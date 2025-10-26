using GrantManagement.Core.DTOs;
using GrantManagement.Core.Entities;
using GrantManagement.Core.Enums;

namespace GrantManagement.Core.Interfaces
{
    public interface IUserService
    {
        Task<IEnumerable<UserDto>> GetAllUsersAsync();
        Task<UserDto?> GetUserByIdAsync(int id);
        Task<UserDto> CreateUserAsync(CreateUserDto createDto, User currentUser);
        Task<UserDto> UpdateUserAsync(int id, UpdateUserDto updateDto, User currentUser);
        Task DeleteUserAsync(int id, User currentUser);
        Task<IEnumerable<UserDto>> SearchUsersAsync(string searchTerm);
        Task<IEnumerable<UserRole>> GetAvailableRolesAsync(User currentUser);
        bool CanUserManageRole(User currentUser, UserRole targetRole);
        bool CanUserManageUser(User currentUser, User targetUser);
    }
}