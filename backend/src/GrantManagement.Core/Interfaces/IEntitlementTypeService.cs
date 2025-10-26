using System.Collections.Generic;
using System.Threading.Tasks;
using GrantManagement.Core.DTOs;

namespace GrantManagement.Core.Interfaces
{
    public interface IEntitlementTypeService
    {
        Task<IEnumerable<EntitlementTypeDto>> GetAllAsync();
        Task<IEnumerable<EntitlementTypeDto>> GetActiveAsync();
        Task<EntitlementTypeDto?> GetByIdAsync(int id);
        Task<EntitlementTypeDto> CreateAsync(CreateEntitlementTypeDto dto);
        Task<EntitlementTypeDto> UpdateAsync(int id, UpdateEntitlementTypeDto dto);
        Task<bool> DeleteAsync(int id);
    }
}