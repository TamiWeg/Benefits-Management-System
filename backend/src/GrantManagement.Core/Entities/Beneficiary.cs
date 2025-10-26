using System;
using System.ComponentModel.DataAnnotations;

namespace GrantManagement.Core.Entities
{
    public class Beneficiary
    {
        public int Id { get; set; }
        
        [MaxLength(100)]
        public string? LastName { get; set; }
        
        [MaxLength(100)]
        public string? FirstName { get; set; }
        
        [MaxLength(20)]
        public string? Phone { get; set; }
        
        [MaxLength(255)]
        public string? Email { get; set; }
        
        [Required]
        [MaxLength(20)]
        public string NationalId { get; set; } = string.Empty;
        
        [MaxLength(500)]
        public string? Address { get; set; }
        
        [Required]
        [Range(1, int.MaxValue, ErrorMessage = "Number of people must be at least 1")]
        public int NumberOfPeople { get; set; }
        
        [MaxLength(50)]
        public string? CardNumber { get; set; }
        
        public int? EntitlementTypeId { get; set; }
        
        public virtual EntitlementType? EntitlementType { get; set; }
        
        public DateTime CreatedAt { get; set; }
        
        public DateTime UpdatedAt { get; set; }
        
        public int? CreatedByUserId { get; set; }
        
        public int? UpdatedByUserId { get; set; }
    }
}