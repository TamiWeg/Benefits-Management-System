using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using GrantManagement.Core.DTOs;
using GrantManagement.Core.Interfaces;
using System.Security.Claims;

namespace GrantManagement.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class BeneficiaryController : ControllerBase
    {
        private readonly IBeneficiaryService _beneficiaryService;

        public BeneficiaryController(IBeneficiaryService beneficiaryService)
        {
            _beneficiaryService = beneficiaryService;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<BeneficiaryDto>>> GetAllBeneficiaries()
        {
            var beneficiaries = await _beneficiaryService.GetAllBeneficiariesAsync();
            return Ok(beneficiaries);
        }

        [HttpGet("search")]
        public async Task<ActionResult<IEnumerable<BeneficiaryDto>>> SearchBeneficiaries([FromQuery] string searchTerm)
        {
            if (string.IsNullOrWhiteSpace(searchTerm))
            {
                return await GetAllBeneficiaries();
            }

            var beneficiaries = await _beneficiaryService.SearchBeneficiariesAsync(searchTerm);
            return Ok(beneficiaries);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<BeneficiaryDto>> GetBeneficiary(int id)
        {
            var beneficiary = await _beneficiaryService.GetBeneficiaryByIdAsync(id);
            if (beneficiary == null)
            {
                return NotFound();
            }
            return Ok(beneficiary);
        }

        [HttpPost]
        [Authorize(Roles = "Manager,Coordinator")]
        public async Task<ActionResult<BeneficiaryDto>> CreateBeneficiary(CreateBeneficiaryDto dto)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var beneficiary = await _beneficiaryService.CreateBeneficiaryAsync(dto, userId);
            return CreatedAtAction(nameof(GetBeneficiary), new { id = beneficiary.Id }, beneficiary);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Manager,Coordinator")]
        public async Task<ActionResult<BeneficiaryDto>> UpdateBeneficiary(int id, UpdateBeneficiaryDto dto)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var beneficiary = await _beneficiaryService.UpdateBeneficiaryAsync(id, dto, userId);
            if (beneficiary == null)
            {
                return NotFound();
            }
            return Ok(beneficiary);
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Manager,Coordinator")]
        public async Task<ActionResult> DeleteBeneficiary(int id)
        {
            var result = await _beneficiaryService.DeleteBeneficiaryAsync(id);
            if (!result)
            {
                return NotFound();
            }
            return NoContent();
        }

        [HttpPost("import")]
        [Authorize(Roles = "Manager")]
        public async Task<ActionResult<ImportResultDto>> ImportBeneficiaries(IFormFile file)
        {
            if (file == null || file.Length == 0)
            {
                return BadRequest("No file uploaded.");
            }

            var allowedExtensions = new[] { ".xlsx", ".xls", ".csv" };
            var fileExtension = Path.GetExtension(file.FileName).ToLowerInvariant();
            
            if (!allowedExtensions.Contains(fileExtension))
            {
                return BadRequest("Invalid file format. Only .xlsx, .xls, and .csv files are allowed.");
            }

            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var result = await _beneficiaryService.ImportBeneficiariesFromExcelAsync(file, userId);
            
            if (result.Success)
            {
                return Ok(result);
            }
            else
            {
                return BadRequest(result);
            }
        }

        [HttpGet("template")]
        [Authorize(Roles = "Manager")]
        public async Task<ActionResult> DownloadTemplate()
        {
            var templateData = await _beneficiaryService.GenerateTemplateAsync();
            return File(templateData, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "beneficiary_template.xlsx");
        }

        [HttpGet("national-id/{nationalId}")]
        public async Task<ActionResult<BeneficiaryDto>> GetBeneficiaryByNationalId(string nationalId)
        {
            var beneficiary = await _beneficiaryService.GetBeneficiaryByNationalIdAsync(nationalId);
            if (beneficiary == null)
            {
                return NotFound();
            }
            return Ok(beneficiary);
        }

        [HttpGet("check-card/{cardNumber}")]
        public async Task<ActionResult<object>> CheckCardExists(string cardNumber)
        {
            var exists = await _beneficiaryService.CheckCardExistsAsync(cardNumber);
            return Ok(new { exists });
        }

        [HttpPatch("associate-card")]
        [Authorize(Roles = "Manager,Coordinator,Clerk")]
        public async Task<ActionResult<BeneficiaryDto>> AssociateCard([FromBody] AssociateCardRequest request)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
            var beneficiary = await _beneficiaryService.AssociateCardAsync(request.NationalId, request.CardNumber, userId);
            if (beneficiary == null)
            {
                return NotFound("Beneficiary not found");
            }
            return Ok(beneficiary);
        }

        [HttpGet("debug-claims")]
        [Authorize]
        public ActionResult GetClaims()
        {
            var claims = User.Claims.Select(c => new { c.Type, c.Value }).ToList();
            var isInManagerRole = User.IsInRole("Manager");
            var isInCoordinatorRole = User.IsInRole("Coordinator");
            
            return Ok(new 
            { 
                Claims = claims,
                IsInManagerRole = isInManagerRole,
                IsInCoordinatorRole = isInCoordinatorRole,
                Identity = User.Identity?.Name,
                AuthenticationType = User.Identity?.AuthenticationType,
                IsAuthenticated = User.Identity?.IsAuthenticated
            });
        }
    }

    public class AssociateCardRequest
    {
        public string NationalId { get; set; } = string.Empty;
        public string CardNumber { get; set; } = string.Empty;
    }
}