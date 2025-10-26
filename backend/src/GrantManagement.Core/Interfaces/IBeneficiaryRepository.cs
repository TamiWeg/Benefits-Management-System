using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using GrantManagement.Core.Entities;

namespace GrantManagement.Core.Interfaces
{
    public interface IBeneficiaryRepository
    {
        Task<IEnumerable<Beneficiary>> GetAllAsync();
        Task<IEnumerable<Beneficiary>> SearchAsync(string searchTerm);
        Task<Beneficiary?> GetByIdAsync(int id);
        Task<Beneficiary?> GetByNationalIdAsync(string nationalId);
        Task<bool> ExistsAsync(string nationalId);
        Task<bool> CardExistsAsync(string cardNumber);
        Task<Beneficiary> AddAsync(Beneficiary beneficiary);
        Task<IEnumerable<Beneficiary>> AddRangeAsync(IEnumerable<Beneficiary> beneficiaries);
        Task UpdateAsync(Beneficiary beneficiary);
        Task DeleteAsync(Beneficiary beneficiary);
        Task<int> GetCountAsync();
        Task<IEnumerable<string>> GetDuplicateNationalIdsAsync(IEnumerable<string> nationalIds);
    }
}