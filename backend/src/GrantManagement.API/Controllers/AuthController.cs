using Microsoft.AspNetCore.Mvc;
using GrantManagement.Core.DTOs;
using GrantManagement.Core.Interfaces;

namespace GrantManagement.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;
        private readonly IUserRepository _userRepository;
        private readonly ILogger<AuthController> _logger;

        public AuthController(IAuthService authService, IUserRepository userRepository, ILogger<AuthController> logger)
        {
            _authService = authService;
            _userRepository = userRepository;
            _logger = logger;
        }

        [HttpPost("login")]
        public async Task<ActionResult<AuthResponseDto>> Login([FromBody] LoginDto loginDto)
        {
            try
            {
                if (string.IsNullOrEmpty(loginDto.Email) || string.IsNullOrEmpty(loginDto.Password))
                {
                    return BadRequest("Email and password are required");
                }

                _logger.LogInformation("Login attempt for email: {Email}", loginDto.Email);

                var response = await _authService.LoginAsync(loginDto);

                _logger.LogInformation("Successful login for user: {UserId}", response.User.Id);

                return Ok(response);
            }
            catch (UnauthorizedAccessException ex)
            {
                _logger.LogWarning("Failed login attempt for email: {Email}", loginDto.Email);
                return Unauthorized(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error during login for email: {Email}", loginDto.Email);
                return StatusCode(500, new { message = "An error occurred during login" });
            }
        }

        [HttpPost("logout")]
        public IActionResult Logout()
        {
            // Since we're using stateless JWT tokens, logout is handled client-side
            // by removing the token from storage
            _logger.LogInformation("User logout requested");
            return Ok(new { message = "Logged out successfully" });
        }

        [HttpPost("seed-admin")]
        public async Task<IActionResult> SeedAdmin()
        {
            try
            {
                // Only allow in development environment
                if (!Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT")?.Equals("Development", StringComparison.OrdinalIgnoreCase) ?? true)
                {
                    return NotFound();
                }

                // Check if admin user already exists
                var existingUser = await _userRepository.GetByEmailAsync("admin@grantmanagement.com");
                if (existingUser != null)
                {
                    return BadRequest("Admin user already exists");
                }

                var adminUser = new GrantManagement.Core.Entities.User
                {
                    FullName = "System Administrator",
                    Email = "admin@grantmanagement.com", 
                    Phone = "555-0000",
                    Role = GrantManagement.Core.Enums.UserRole.Manager,
                    PasswordHash = _authService.HashPassword("admin123"),
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                };

                await _userRepository.AddAsync(adminUser);

                _logger.LogInformation("Admin user seeded successfully");
                return Ok(new { message = "Admin user created successfully" });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error seeding admin user");
                return StatusCode(500, new { message = "Error creating admin user" });
            }
        }
    }
}