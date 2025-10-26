using System;

namespace GrantManagement.Core.DTOs
{
    public class BeneficiaryDto
    {
        public int Id { get; set; }
        public string? LastName { get; set; }
        public string? FirstName { get; set; }
        public string? Phone { get; set; }
        public string? Email { get; set; }
        public string NationalId { get; set; } = string.Empty;
        public string? Address { get; set; }
        public int NumberOfPeople { get; set; }
        public string? CardNumber { get; set; }
        public int? EntitlementTypeId { get; set; }
        public EntitlementTypeDto? EntitlementType { get; set; }
        public string CardStatus => string.IsNullOrEmpty(CardNumber) ? "no card" : CardNumber;
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
    }

    public class CreateBeneficiaryDto
    {
        public string? LastName { get; set; }
        public string? FirstName { get; set; }
        public string? Phone { get; set; }
        public string? Email { get; set; }
        public string NationalId { get; set; } = string.Empty;
        public string? Address { get; set; }
        public int NumberOfPeople { get; set; }
        public string? CardNumber { get; set; }
        public int? EntitlementTypeId { get; set; }
    }

    public class UpdateBeneficiaryDto
    {
        public string? LastName { get; set; }
        public string? FirstName { get; set; }
        public string? Phone { get; set; }
        public string? Email { get; set; }
        public string NationalId { get; set; } = string.Empty;
        public string? Address { get; set; }
        public int NumberOfPeople { get; set; }
        public string? CardNumber { get; set; }
        public int? EntitlementTypeId { get; set; }
    }

    public class BeneficiaryImportDto
    {
        public string? LastName { get; set; }
        public string? FirstName { get; set; }
        public string? Phone { get; set; }
        public string? Email { get; set; }
        public string NationalId { get; set; } = string.Empty;
        public string? Address { get; set; }
        public int NumberOfPeople { get; set; }
        public string? CardNumber { get; set; }
        public string? EntitlementTypeName { get; set; }
        public int RowNumber { get; set; }
    }

    public class ImportResultDto
    {
        public bool Success { get; set; }
        public string Message { get; set; } = string.Empty;
        public int TotalRows { get; set; }
        public int SuccessfulRows { get; set; }
        public List<ImportErrorDto> Errors { get; set; } = new List<ImportErrorDto>();
    }

    public class ImportErrorDto
    {
        public int RowNumber { get; set; }
        public string NationalId { get; set; } = string.Empty;
        public string ErrorMessage { get; set; } = string.Empty;
    }
}