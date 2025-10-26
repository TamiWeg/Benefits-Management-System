using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using GrantManagement.Core.DTOs;
using GrantManagement.Core.Enums;
using GrantManagement.Core.Interfaces;

namespace GrantManagement.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class UsersController : ControllerBase
    {
        private readonly IUserService _userService;
        private readonly IUserRepository _userRepository;
        private readonly ILogger<UsersController> _logger;

        public UsersController(IUserService userService, IUserRepository userRepository, ILogger<UsersController> logger)
        {
            _userService = userService;
            _userRepository = userRepository;
            _logger = logger;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<UserDto>>> GetAllUsers()
        {
            try
            {
                _logger.LogInformation("Getting all users for user: {UserId}", GetCurrentUserId());
                var users = await _userService.GetAllUsersAsync();
                return Ok(users);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting all users");
                return StatusCode(500, new { message = "Error retrieving users" });
            }
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<UserDto>> GetUser(int id)
        {
            try
            {
                var user = await _userService.GetUserByIdAsync(id);
                if (user == null)
                {
                    return NotFound(new { message = "User not found" });
                }

                return Ok(user);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting user with ID: {UserId}", id);
                return StatusCode(500, new { message = "Error retrieving user" });
            }
        }

        [HttpPost]
        [Authorize(Roles = "Manager,Coordinator")]
        public async Task<ActionResult<UserDto>> CreateUser([FromBody] CreateUserDto createDto)
        {
            try
            {
                var currentUser = await GetCurrentUserAsync();
                if (currentUser == null)
                {
                    return Unauthorized();
                }

                _logger.LogInformation("Creating user: {FullName} by user: {CurrentUserId}", createDto.FullName, currentUser.Id);

                var user = await _userService.CreateUserAsync(createDto, currentUser);
                
                _logger.LogInformation("Successfully created user: {UserId}", user.Id);
                
                return CreatedAtAction(nameof(GetUser), new { id = user.Id }, user);
            }
            catch (UnauthorizedAccessException ex)
            {
                _logger.LogWarning("Unauthorized user creation attempt: {Message}", ex.Message);
                return Forbid(ex.Message);
            }
            catch (InvalidOperationException ex)
            {
                _logger.LogWarning("Invalid user creation attempt: {Message}", ex.Message);
                return BadRequest(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error creating user");
                return StatusCode(500, new { message = "Error creating user" });
            }
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Manager,Coordinator")]
        public async Task<ActionResult<UserDto>> UpdateUser(int id, [FromBody] UpdateUserDto updateDto)
        {
            try
            {
                var currentUser = await GetCurrentUserAsync();
                if (currentUser == null)
                {
                    return Unauthorized();
                }

                _logger.LogInformation("Updating user: {UserId} by user: {CurrentUserId}", id, currentUser.Id);

                var user = await _userService.UpdateUserAsync(id, updateDto, currentUser);
                
                _logger.LogInformation("Successfully updated user: {UserId}", user.Id);
                
                return Ok(user);
            }
            catch (UnauthorizedAccessException ex)
            {
                _logger.LogWarning("Unauthorized user update attempt: {Message}", ex.Message);
                return Forbid(ex.Message);
            }
            catch (InvalidOperationException ex)
            {
                _logger.LogWarning("Invalid user update attempt: {Message}", ex.Message);
                return BadRequest(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error updating user with ID: {UserId}", id);
                return StatusCode(500, new { message = "Error updating user" });
            }
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Manager,Coordinator")]
        public async Task<IActionResult> DeleteUser(int id)
        {
            try
            {
                var currentUser = await GetCurrentUserAsync();
                if (currentUser == null)
                {
                    return Unauthorized();
                }

                _logger.LogInformation("Deleting user: {UserId} by user: {CurrentUserId}", id, currentUser.Id);

                await _userService.DeleteUserAsync(id, currentUser);
                
                _logger.LogInformation("Successfully deleted user: {UserId}", id);
                
                return NoContent();
            }
            catch (UnauthorizedAccessException ex)
            {
                _logger.LogWarning("Unauthorized user deletion attempt: {Message}", ex.Message);
                return Forbid(ex.Message);
            }
            catch (InvalidOperationException ex)
            {
                _logger.LogWarning("Invalid user deletion attempt: {Message}", ex.Message);
                return BadRequest(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error deleting user with ID: {UserId}", id);
                return StatusCode(500, new { message = "Error deleting user" });
            }
        }

        [HttpGet("search")]
        public async Task<ActionResult<IEnumerable<UserDto>>> SearchUsers([FromQuery] string searchTerm = "")
        {
            try
            {
                _logger.LogInformation("Searching users with term: {SearchTerm}", searchTerm);
                var users = await _userService.SearchUsersAsync(searchTerm);
                return Ok(users);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error searching users");
                return StatusCode(500, new { message = "Error searching users" });
            }
        }

        [HttpGet("available-roles")]
        [Authorize(Roles = "Manager,Coordinator")]
        public async Task<ActionResult<IEnumerable<UserRole>>> GetAvailableRoles()
        {
            try
            {
                var currentUser = await GetCurrentUserAsync();
                if (currentUser == null)
                {
                    return Unauthorized();
                }

                var roles = await _userService.GetAvailableRolesAsync(currentUser);
                return Ok(roles);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting available roles");
                return StatusCode(500, new { message = "Error retrieving available roles" });
            }
        }

        private int GetCurrentUserId()
        {
            var userIdClaim = User.FindFirst("UserId") ?? User.FindFirst(ClaimTypes.NameIdentifier);
            return int.TryParse(userIdClaim?.Value, out var userId) ? userId : 0;
        }

        private async Task<Core.Entities.User?> GetCurrentUserAsync()
        {
            var userId = GetCurrentUserId();
            return userId > 0 ? await _userRepository.GetByIdAsync(userId) : null;
        }
    }
}