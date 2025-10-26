using GrantManagement.Core.DTOs;
using GrantManagement.Core.Entities;
using GrantManagement.Core.Enums;
using GrantManagement.Core.Interfaces;

namespace GrantManagement.Application.Services
{
    public class UserService : IUserService
    {
        private readonly IUserRepository _userRepository;
        private readonly IAuthService _authService;

        public UserService(IUserRepository userRepository, IAuthService authService)
        {
            _userRepository = userRepository;
            _authService = authService;
        }

        public async Task<IEnumerable<UserDto>> GetAllUsersAsync()
        {
            var users = await _userRepository.GetAllAsync();
            return users.Select(MapToDto);
        }

        public async Task<UserDto?> GetUserByIdAsync(int id)
        {
            var user = await _userRepository.GetByIdAsync(id);
            return user != null ? MapToDto(user) : null;
        }

        public async Task<UserDto> CreateUserAsync(CreateUserDto createDto, User currentUser)
        {
            if (!CanUserManageRole(currentUser, createDto.Role))
            {
                throw new UnauthorizedAccessException($"You don't have permission to create users with role {createDto.Role}");
            }

            if (!await _userRepository.IsFullNameUniqueAsync(createDto.FullName))
            {
                throw new InvalidOperationException("Full name already exists");
            }

            if (!await _userRepository.IsEmailUniqueAsync(createDto.Email))
            {
                throw new InvalidOperationException("Email already exists");
            }

            if (createDto.Password != createDto.ConfirmPassword)
            {
                throw new InvalidOperationException("Password and confirm password do not match");
            }

            if (createDto.Password.Length < 6)
            {
                throw new InvalidOperationException("Password must be at least 6 characters long");
            }

            if (!IsValidEmail(createDto.Email))
            {
                throw new InvalidOperationException("Invalid email format");
            }

            if (!IsValidIsraeliPhone(createDto.Phone))
            {
                throw new InvalidOperationException("Invalid Israeli phone number format");
            }

            var user = new User
            {
                FullName = createDto.FullName,
                Email = createDto.Email,
                Phone = createDto.Phone,
                PasswordHash = _authService.HashPassword(createDto.Password),
                Role = createDto.Role
            };

            var createdUser = await _userRepository.AddAsync(user);
            return MapToDto(createdUser);
        }

        public async Task<UserDto> UpdateUserAsync(int id, UpdateUserDto updateDto, User currentUser)
        {
            var existingUser = await _userRepository.GetByIdAsync(id);
            if (existingUser == null)
            {
                throw new InvalidOperationException("User not found");
            }

            if (!CanUserManageUser(currentUser, existingUser))
            {
                throw new UnauthorizedAccessException("You don't have permission to edit this user");
            }

            if (!await _userRepository.IsFullNameUniqueAsync(updateDto.FullName, id))
            {
                throw new InvalidOperationException("Full name already exists");
            }

            if (!await _userRepository.IsEmailUniqueAsync(updateDto.Email, id))
            {
                throw new InvalidOperationException("Email already exists");
            }

            if (!IsValidEmail(updateDto.Email))
            {
                throw new InvalidOperationException("Invalid email format");
            }

            if (!IsValidIsraeliPhone(updateDto.Phone))
            {
                throw new InvalidOperationException("Invalid Israeli phone number format");
            }

            existingUser.FullName = updateDto.FullName;
            existingUser.Email = updateDto.Email;
            existingUser.Phone = updateDto.Phone;

            if (!string.IsNullOrEmpty(updateDto.Password))
            {
                if (updateDto.Password != updateDto.ConfirmPassword)
                {
                    throw new InvalidOperationException("Password and confirm password do not match");
                }

                if (updateDto.Password.Length < 6)
                {
                    throw new InvalidOperationException("Password must be at least 6 characters long");
                }

                existingUser.PasswordHash = _authService.HashPassword(updateDto.Password);
            }

            await _userRepository.UpdateAsync(existingUser);
            return MapToDto(existingUser);
        }

        public async Task DeleteUserAsync(int id, User currentUser)
        {
            var userToDelete = await _userRepository.GetByIdAsync(id);
            if (userToDelete == null)
            {
                throw new InvalidOperationException("User not found");
            }

            if (!CanUserManageUser(currentUser, userToDelete))
            {
                throw new UnauthorizedAccessException("You don't have permission to delete this user");
            }

            await _userRepository.DeleteAsync(id);
        }

        public async Task<IEnumerable<UserDto>> SearchUsersAsync(string searchTerm)
        {
            var users = await _userRepository.SearchAsync(searchTerm);
            return users.Select(MapToDto);
        }

        public async Task<IEnumerable<UserRole>> GetAvailableRolesAsync(User currentUser)
        {
            return await Task.FromResult(GetAvailableRoles(currentUser));
        }

        public bool CanUserManageRole(User currentUser, UserRole targetRole)
        {
            return currentUser.Role switch
            {
                UserRole.Manager => true,
                UserRole.Coordinator => targetRole == UserRole.Coordinator || targetRole == UserRole.Clerk,
                UserRole.Clerk => targetRole == UserRole.Clerk,
                _ => false
            };
        }

        public bool CanUserManageUser(User currentUser, User targetUser)
        {
            return CanUserManageRole(currentUser, targetUser.Role);
        }

        private IEnumerable<UserRole> GetAvailableRoles(User currentUser)
        {
            return currentUser.Role switch
            {
                UserRole.Manager => new[] { UserRole.Manager, UserRole.Coordinator, UserRole.Clerk },
                UserRole.Coordinator => new[] { UserRole.Coordinator, UserRole.Clerk },
                UserRole.Clerk => new[] { UserRole.Clerk },
                _ => Array.Empty<UserRole>()
            };
        }

        private UserDto MapToDto(User user)
        {
            return new UserDto
            {
                Id = user.Id,
                FullName = user.FullName,
                Email = user.Email,
                Phone = user.Phone,
                Role = user.Role,
                CreatedAt = user.CreatedAt,
                UpdatedAt = user.UpdatedAt
            };
        }

        private bool IsValidEmail(string email)
        {
            try
            {
                var addr = new System.Net.Mail.MailAddress(email);
                return addr.Address == email;
            }
            catch
            {
                return false;
            }
        }

        private bool IsValidIsraeliPhone(string phone)
        {
            // Israeli phone formats: 05X-XXXXXXX or 0X-XXXXXXX
            var israeliPhonePattern = @"^(0[2-9]\d{1}-?\d{7}|05[0-9]\d{1}-?\d{6})$";
            return System.Text.RegularExpressions.Regex.IsMatch(phone, israeliPhonePattern);
        }
    }
}