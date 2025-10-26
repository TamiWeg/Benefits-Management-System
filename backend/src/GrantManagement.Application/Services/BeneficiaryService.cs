using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using OfficeOpenXml;
using GrantManagement.Core.Entities;
using GrantManagement.Core.DTOs;
using GrantManagement.Core.Interfaces;

namespace GrantManagement.Application.Services
{
    public class BeneficiaryService : IBeneficiaryService
    {
        private readonly IBeneficiaryRepository _beneficiaryRepository;
        private readonly IEntitlementTypeRepository _entitlementTypeRepository;

        public BeneficiaryService(IBeneficiaryRepository beneficiaryRepository, IEntitlementTypeRepository entitlementTypeRepository)
        {
            _beneficiaryRepository = beneficiaryRepository;
            _entitlementTypeRepository = entitlementTypeRepository;
        }

        public async Task<IEnumerable<BeneficiaryDto>> GetAllBeneficiariesAsync()
        {
            var beneficiaries = await _beneficiaryRepository.GetAllAsync();
            return beneficiaries.Select(MapToDto);
        }

        public async Task<IEnumerable<BeneficiaryDto>> SearchBeneficiariesAsync(string searchTerm)
        {
            var beneficiaries = await _beneficiaryRepository.SearchAsync(searchTerm);
            return beneficiaries.Select(MapToDto);
        }

        public async Task<BeneficiaryDto?> GetBeneficiaryByIdAsync(int id)
        {
            var beneficiary = await _beneficiaryRepository.GetByIdAsync(id);
            return beneficiary != null ? MapToDto(beneficiary) : null;
        }

        public async Task<BeneficiaryDto?> GetBeneficiaryByNationalIdAsync(string nationalId)
        {
            var beneficiary = await _beneficiaryRepository.GetByNationalIdAsync(nationalId);
            return beneficiary != null ? MapToDto(beneficiary) : null;
        }

        public async Task<bool> CheckCardExistsAsync(string cardNumber)
        {
            return await _beneficiaryRepository.CardExistsAsync(cardNumber);
        }

        public async Task<BeneficiaryDto?> AssociateCardAsync(string nationalId, string cardNumber, int userId)
        {
            var beneficiary = await _beneficiaryRepository.GetByNationalIdAsync(nationalId);
            if (beneficiary == null)
                return null;

            // Check if card number already exists
            if (await _beneficiaryRepository.CardExistsAsync(cardNumber))
            {
                throw new InvalidOperationException("Card number already exists in the system.");
            }

            beneficiary.CardNumber = cardNumber;
            beneficiary.UpdatedByUserId = userId;

            await _beneficiaryRepository.UpdateAsync(beneficiary);
            return MapToDto(beneficiary);
        }

        public async Task<BeneficiaryDto> CreateBeneficiaryAsync(CreateBeneficiaryDto dto, int userId)
        {
            if (await _beneficiaryRepository.ExistsAsync(dto.NationalId))
            {
                throw new InvalidOperationException($"Beneficiary with National ID '{dto.NationalId}' already exists.");
            }

            var beneficiary = new Beneficiary
            {
                LastName = dto.LastName,
                FirstName = dto.FirstName,
                Phone = dto.Phone,
                Email = dto.Email,
                NationalId = dto.NationalId,
                Address = dto.Address,
                NumberOfPeople = dto.NumberOfPeople,
                CardNumber = dto.CardNumber,
                EntitlementTypeId = dto.EntitlementTypeId,
                CreatedByUserId = userId,
                UpdatedByUserId = userId
            };

            var createdBeneficiary = await _beneficiaryRepository.AddAsync(beneficiary);
            return MapToDto(createdBeneficiary);
        }

        public async Task<BeneficiaryDto?> UpdateBeneficiaryAsync(int id, UpdateBeneficiaryDto dto, int userId)
        {
            var beneficiary = await _beneficiaryRepository.GetByIdAsync(id);
            if (beneficiary == null)
                return null;

            if (beneficiary.NationalId != dto.NationalId && await _beneficiaryRepository.ExistsAsync(dto.NationalId))
            {
                throw new InvalidOperationException($"Beneficiary with National ID '{dto.NationalId}' already exists.");
            }

            beneficiary.LastName = dto.LastName;
            beneficiary.FirstName = dto.FirstName;
            beneficiary.Phone = dto.Phone;
            beneficiary.Email = dto.Email;
            beneficiary.NationalId = dto.NationalId;
            beneficiary.Address = dto.Address;
            beneficiary.NumberOfPeople = dto.NumberOfPeople;
            beneficiary.CardNumber = dto.CardNumber;
            beneficiary.EntitlementTypeId = dto.EntitlementTypeId;
            beneficiary.UpdatedByUserId = userId;

            await _beneficiaryRepository.UpdateAsync(beneficiary);
            return MapToDto(beneficiary);
        }

        public async Task<bool> DeleteBeneficiaryAsync(int id)
        {
            var beneficiary = await _beneficiaryRepository.GetByIdAsync(id);
            if (beneficiary == null)
                return false;

            await _beneficiaryRepository.DeleteAsync(beneficiary);
            return true;
        }

        public async Task<ImportResultDto> ImportBeneficiariesFromExcelAsync(IFormFile file, int userId)
        {
            var result = new ImportResultDto();
            var fileExtension = Path.GetExtension(file.FileName).ToLowerInvariant();
            
            try
            {
                List<BeneficiaryImportDto> beneficiaries;

                if (fileExtension == ".csv")
                {
                    beneficiaries = await ParseCsvFile(file);
                }
                else
                {
                    beneficiaries = await ParseExcelFile(file);
                }

                if (beneficiaries == null || beneficiaries.Count == 0)
                {
                    result.Success = false;
                    result.Message = "No valid data found in the file.";
                    return result;
                }

                result.TotalRows = beneficiaries.Count;

                var validationResult = await ValidateImportData(beneficiaries);
                if (!validationResult.IsValid)
                {
                    result.Success = false;
                    result.Message = $"Import failed: {validationResult.Errors.Count} error(s) found. No data was imported. Please fix all errors and upload a valid file.";
                    result.Errors = validationResult.Errors;
                    return result;
                }

                // Get entitlement types for mapping
                var entitlementTypes = await _entitlementTypeRepository.GetAllAsync();
                var entitlementTypeDict = entitlementTypes.ToDictionary(et => et.Name.ToLower(), et => et.Id);
                
                var entitiesToAdd = new List<Beneficiary>();
                foreach (var b in beneficiaries)
                {
                    var entity = new Beneficiary
                    {
                        LastName = b.LastName,
                        FirstName = b.FirstName,
                        Phone = b.Phone,
                        Email = b.Email,
                        NationalId = b.NationalId,
                        Address = b.Address,
                        NumberOfPeople = b.NumberOfPeople,
                        CardNumber = b.CardNumber,
                        CreatedByUserId = userId,
                        UpdatedByUserId = userId
                    };
                    
                    // Map entitlement type name to ID
                    if (!string.IsNullOrWhiteSpace(b.EntitlementTypeName))
                    {
                        if (entitlementTypeDict.TryGetValue(b.EntitlementTypeName.ToLower(), out var typeId))
                        {
                            entity.EntitlementTypeId = typeId;
                        }
                    }
                    
                    entitiesToAdd.Add(entity);
                }

                await _beneficiaryRepository.AddRangeAsync(entitiesToAdd);
                
                result.Success = true;
                result.SuccessfulRows = beneficiaries.Count;
                result.Message = $"Successfully imported {result.SuccessfulRows} beneficiaries.";
            }
            catch (Exception ex)
            {
                result.Success = false;
                result.Message = $"Error processing file: {ex.Message}";
            }

            return result;
        }

        public async Task<byte[]> GenerateTemplateAsync()
        {
            // Set EPPlus license for non-commercial use
            ExcelPackage.License.SetNonCommercialPersonal("Grant Management System");
            
            using var package = new ExcelPackage();
            var worksheet = package.Workbook.Worksheets.Add("Beneficiary Template");

            var headers = new[]
            {
                "Last Name", "First Name", "Phone", "Email", 
                "National ID*", "Address", "Number of People*", "Card Number", "Entitlement Type"
            };

            for (int i = 0; i < headers.Length; i++)
            {
                worksheet.Cells[1, i + 1].Value = headers[i];
                worksheet.Cells[1, i + 1].Style.Font.Bold = true;
                
                if (headers[i].Contains("*"))
                {
                    worksheet.Cells[1, i + 1].Style.Font.Color.SetColor(System.Drawing.Color.Red);
                }
            }

            worksheet.Cells[2, 1].Value = "Doe";
            worksheet.Cells[2, 2].Value = "John";
            worksheet.Cells[2, 3].Value = "050-1234567";
            worksheet.Cells[2, 4].Value = "john.doe@email.com";
            worksheet.Cells[2, 5].Value = "123456789";
            worksheet.Cells[2, 6].Value = "123 Main Street";
            worksheet.Cells[2, 7].Value = 3;
            worksheet.Cells[2, 8].Value = "CARD001";
            worksheet.Cells[2, 9].Value = "Welfare";

            worksheet.Cells.AutoFitColumns();

            return package.GetAsByteArray();
        }

        private async Task<(bool IsValid, List<ImportErrorDto> Errors)> ValidateImportData(List<BeneficiaryImportDto> beneficiaries)
        {
            var errors = new List<ImportErrorDto>();
            
            var nationalIds = beneficiaries.Select(b => b.NationalId).ToList();
            var existingNationalIds = await _beneficiaryRepository.GetDuplicateNationalIdsAsync(nationalIds);

            foreach (var beneficiary in beneficiaries)
            {
                // Validate National ID
                if (string.IsNullOrWhiteSpace(beneficiary.NationalId))
                {
                    errors.Add(new ImportErrorDto
                    {
                        RowNumber = beneficiary.RowNumber,
                        NationalId = beneficiary.NationalId,
                        ErrorMessage = "National ID is required"
                    });
                }
                else if (!IsValidNationalId(beneficiary.NationalId))
                {
                    errors.Add(new ImportErrorDto
                    {
                        RowNumber = beneficiary.RowNumber,
                        NationalId = beneficiary.NationalId,
                        ErrorMessage = "National ID must be exactly 9 digits"
                    });
                }

                // Validate Number of People
                if (beneficiary.NumberOfPeople <= 0)
                {
                    errors.Add(new ImportErrorDto
                    {
                        RowNumber = beneficiary.RowNumber,
                        NationalId = beneficiary.NationalId,
                        ErrorMessage = "Number of people must be at least 1"
                    });
                }

                // Validate Phone Number
                if (!string.IsNullOrWhiteSpace(beneficiary.Phone) && !IsValidPhoneNumber(beneficiary.Phone))
                {
                    errors.Add(new ImportErrorDto
                    {
                        RowNumber = beneficiary.RowNumber,
                        NationalId = beneficiary.NationalId,
                        ErrorMessage = "Phone number format is invalid. Use format: +1234567890 or 050-1234567"
                    });
                }

                // Validate Email Format
                if (!string.IsNullOrWhiteSpace(beneficiary.Email) && !IsValidEmail(beneficiary.Email))
                {
                    errors.Add(new ImportErrorDto
                    {
                        RowNumber = beneficiary.RowNumber,
                        NationalId = beneficiary.NationalId,
                        ErrorMessage = "Email format is invalid"
                    });
                }

                // Check for existing National ID in database
                if (!string.IsNullOrWhiteSpace(beneficiary.NationalId) && existingNationalIds.Contains(beneficiary.NationalId))
                {
                    errors.Add(new ImportErrorDto
                    {
                        RowNumber = beneficiary.RowNumber,
                        NationalId = beneficiary.NationalId,
                        ErrorMessage = "Beneficiary with this National ID already exists in database"
                    });
                }
            }

            // Check for duplicate National IDs within the file
            var duplicatesInFile = nationalIds
                .Where(id => !string.IsNullOrWhiteSpace(id))
                .GroupBy(id => id)
                .Where(g => g.Count() > 1)
                .Select(g => g.Key);

            foreach (var duplicate in duplicatesInFile)
            {
                var duplicateRows = beneficiaries.Where(b => b.NationalId == duplicate);
                foreach (var row in duplicateRows)
                {
                    errors.Add(new ImportErrorDto
                    {
                        RowNumber = row.RowNumber,
                        NationalId = row.NationalId,
                        ErrorMessage = "Duplicate National ID found within this file"
                    });
                }
            }

            return (errors.Count == 0, errors);
        }

        private static bool IsValidNationalId(string nationalId)
        {
            // National ID must be exactly 9 digits
            if (string.IsNullOrWhiteSpace(nationalId))
                return false;
            
            return nationalId.Length == 9 && nationalId.All(char.IsDigit);
        }

        private static bool IsValidPhoneNumber(string phoneNumber)
        {
            if (string.IsNullOrWhiteSpace(phoneNumber))
                return false;

            // Remove common separators and spaces
            var cleanPhone = phoneNumber.Replace("-", "").Replace(" ", "").Replace("(", "").Replace(")", "");
            
            // Accept formats like +1234567890 (international) or local numbers
            if (cleanPhone.StartsWith("+"))
            {
                cleanPhone = cleanPhone.Substring(1);
                return cleanPhone.Length >= 10 && cleanPhone.Length <= 15 && cleanPhone.All(char.IsDigit);
            }
            
            // Local formats: should be 10-12 digits
            return cleanPhone.Length >= 10 && cleanPhone.Length <= 12 && cleanPhone.All(char.IsDigit);
        }

        private static bool IsValidEmail(string email)
        {
            if (string.IsNullOrWhiteSpace(email))
                return false;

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

        private async Task<List<BeneficiaryImportDto>> ParseExcelFile(IFormFile file)
        {
            var beneficiaries = new List<BeneficiaryImportDto>();
            
            using var stream = file.OpenReadStream();
            using var package = new ExcelPackage(stream);
            
            var worksheet = package.Workbook.Worksheets.FirstOrDefault();
            if (worksheet == null)
                return beneficiaries;

            var rowCount = worksheet.Dimension?.Rows ?? 0;
            if (rowCount < 2)
                return beneficiaries;

            for (int row = 2; row <= rowCount; row++)
            {
                var beneficiary = new BeneficiaryImportDto
                {
                    RowNumber = row,
                    LastName = worksheet.Cells[row, 1].Text?.Trim(),
                    FirstName = worksheet.Cells[row, 2].Text?.Trim(),
                    Phone = worksheet.Cells[row, 3].Text?.Trim(),
                    Email = worksheet.Cells[row, 4].Text?.Trim(),
                    NationalId = worksheet.Cells[row, 5].Text?.Trim() ?? string.Empty,
                    Address = worksheet.Cells[row, 6].Text?.Trim(),
                    NumberOfPeople = int.TryParse(worksheet.Cells[row, 7].Text, out var numPeople) ? numPeople : 0,
                    CardNumber = worksheet.Cells[row, 8].Text?.Trim(),
                    EntitlementTypeName = worksheet.Cells[row, 9].Text?.Trim()
                };
                
                beneficiaries.Add(beneficiary);
            }

            return beneficiaries;
        }

        private async Task<List<BeneficiaryImportDto>> ParseCsvFile(IFormFile file)
        {
            var beneficiaries = new List<BeneficiaryImportDto>();
            
            using var reader = new StreamReader(file.OpenReadStream());
            var headerLine = await reader.ReadLineAsync();
            if (string.IsNullOrWhiteSpace(headerLine))
                return beneficiaries;

            var headers = headerLine.Split(',').Select(h => h.Trim().ToLowerInvariant()).ToArray();
            
            // Map CSV headers to expected positions
            var nationalIdIndex = Array.FindIndex(headers, h => h.Contains("nationalid") || h.Contains("national_id") || h.Contains("id"));
            var firstNameIndex = Array.FindIndex(headers, h => h.Contains("firstname") || h.Contains("first_name") || h.Contains("first"));
            var lastNameIndex = Array.FindIndex(headers, h => h.Contains("lastname") || h.Contains("last_name") || h.Contains("last"));
            var emailIndex = Array.FindIndex(headers, h => h.Contains("email"));
            var phoneIndex = Array.FindIndex(headers, h => h.Contains("phone"));
            var addressIndex = Array.FindIndex(headers, h => h.Contains("address"));
            var numberOfPeopleIndex = Array.FindIndex(headers, h => h.Contains("numberofpeople") || h.Contains("number_of_people") || h.Contains("people"));
            var cardNumberIndex = Array.FindIndex(headers, h => h.Contains("cardnumber") || h.Contains("card_number") || h.Contains("card"));
            var entitlementTypeIndex = Array.FindIndex(headers, h => h.Contains("entitlement") || h.Contains("type"));

            var rowNumber = 2;
            string line;
            while ((line = await reader.ReadLineAsync()) != null)
            {
                if (string.IsNullOrWhiteSpace(line))
                    continue;

                var values = line.Split(',').Select(v => v.Trim()).ToArray();
                
                var beneficiary = new BeneficiaryImportDto
                {
                    RowNumber = rowNumber,
                    NationalId = nationalIdIndex >= 0 && nationalIdIndex < values.Length ? values[nationalIdIndex] : string.Empty,
                    FirstName = firstNameIndex >= 0 && firstNameIndex < values.Length ? values[firstNameIndex] : null,
                    LastName = lastNameIndex >= 0 && lastNameIndex < values.Length ? values[lastNameIndex] : null,
                    Email = emailIndex >= 0 && emailIndex < values.Length ? values[emailIndex] : null,
                    Phone = phoneIndex >= 0 && phoneIndex < values.Length ? values[phoneIndex] : null,
                    Address = addressIndex >= 0 && addressIndex < values.Length ? values[addressIndex] : null,
                    NumberOfPeople = numberOfPeopleIndex >= 0 && numberOfPeopleIndex < values.Length && int.TryParse(values[numberOfPeopleIndex], out var numPeople) ? numPeople : 0,
                    CardNumber = cardNumberIndex >= 0 && cardNumberIndex < values.Length ? values[cardNumberIndex] : null,
                    EntitlementTypeName = entitlementTypeIndex >= 0 && entitlementTypeIndex < values.Length ? values[entitlementTypeIndex] : null
                };
                
                beneficiaries.Add(beneficiary);
                rowNumber++;
            }

            return beneficiaries;
        }

        private static BeneficiaryDto MapToDto(Beneficiary beneficiary)
        {
            var dto = new BeneficiaryDto
            {
                Id = beneficiary.Id,
                LastName = beneficiary.LastName,
                FirstName = beneficiary.FirstName,
                Phone = beneficiary.Phone,
                Email = beneficiary.Email,
                NationalId = beneficiary.NationalId,
                Address = beneficiary.Address,
                NumberOfPeople = beneficiary.NumberOfPeople,
                CardNumber = beneficiary.CardNumber,
                EntitlementTypeId = beneficiary.EntitlementTypeId,
                CreatedAt = beneficiary.CreatedAt,
                UpdatedAt = beneficiary.UpdatedAt
            };
            
            if (beneficiary.EntitlementType != null)
            {
                dto.EntitlementType = new EntitlementTypeDto
                {
                    Id = beneficiary.EntitlementType.Id,
                    Name = beneficiary.EntitlementType.Name,
                    Description = beneficiary.EntitlementType.Description,
                    IsActive = beneficiary.EntitlementType.IsActive,
                    CreatedAt = beneficiary.EntitlementType.CreatedAt,
                    UpdatedAt = beneficiary.EntitlementType.UpdatedAt
                };
            }
            
            return dto;
        }
    }
}