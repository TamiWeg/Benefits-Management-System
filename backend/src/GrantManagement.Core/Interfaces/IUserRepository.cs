using GrantManagement.Core.Entities;
using GrantManagement.Core.Enums;

namespace GrantManagement.Core.Interfaces
{
    public interface IUserRepository
    {
        Task<IEnumerable<User>> GetAllAsync();
        Task<User?> GetByIdAsync(int id);
        Task<User?> GetByEmailAsync(string email);
        Task<User> AddAsync(User user);
        Task UpdateAsync(User user);
        Task DeleteAsync(int id);
        Task<bool> IsFullNameUniqueAsync(string fullName, int? excludeUserId = null);
        Task<bool> IsEmailUniqueAsync(string email, int? excludeUserId = null);
        Task<IEnumerable<User>> SearchAsync(string searchTerm);
    }
}