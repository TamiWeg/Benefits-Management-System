using System.Collections.Generic;
using System.Threading.Tasks;
using GrantManagement.Core.DTOs;
using Microsoft.AspNetCore.Http;

namespace GrantManagement.Core.Interfaces
{
    public interface IBeneficiaryService
    {
        Task<IEnumerable<BeneficiaryDto>> GetAllBeneficiariesAsync();
        Task<IEnumerable<BeneficiaryDto>> SearchBeneficiariesAsync(string searchTerm);
        Task<BeneficiaryDto?> GetBeneficiaryByIdAsync(int id);
        Task<BeneficiaryDto?> GetBeneficiaryByNationalIdAsync(string nationalId);
        Task<bool> CheckCardExistsAsync(string cardNumber);
        Task<BeneficiaryDto?> AssociateCardAsync(string nationalId, string cardNumber, int userId);
        Task<BeneficiaryDto> CreateBeneficiaryAsync(CreateBeneficiaryDto dto, int userId);
        Task<BeneficiaryDto?> UpdateBeneficiaryAsync(int id, UpdateBeneficiaryDto dto, int userId);
        Task<bool> DeleteBeneficiaryAsync(int id);
        Task<ImportResultDto> ImportBeneficiariesFromExcelAsync(IFormFile file, int userId);
        Task<byte[]> GenerateTemplateAsync();
    }
}