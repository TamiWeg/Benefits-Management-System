using System.Collections.Generic;
using System.Threading.Tasks;
using GrantManagement.Core.Entities;

namespace GrantManagement.Core.Interfaces
{
    public interface IEntitlementTypeRepository
    {
        Task<IEnumerable<EntitlementType>> GetAllAsync();
        Task<IEnumerable<EntitlementType>> GetActiveAsync();
        Task<EntitlementType?> GetByIdAsync(int id);
        Task<EntitlementType?> GetByNameAsync(string name);
        Task<EntitlementType> AddAsync(EntitlementType entitlementType);
        Task<EntitlementType> UpdateAsync(EntitlementType entitlementType);
        Task<bool> DeleteAsync(int id);
        Task<bool> ExistsAsync(string name);
    }
}