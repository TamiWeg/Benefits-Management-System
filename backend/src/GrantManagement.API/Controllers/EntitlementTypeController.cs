using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using GrantManagement.Core.DTOs;
using GrantManagement.Core.Interfaces;
using System.Threading.Tasks;

namespace GrantManagement.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class EntitlementTypeController : ControllerBase
    {
        private readonly IEntitlementTypeService _entitlementTypeService;

        public EntitlementTypeController(IEntitlementTypeService entitlementTypeService)
        {
            _entitlementTypeService = entitlementTypeService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var entitlementTypes = await _entitlementTypeService.GetAllAsync();
            return Ok(entitlementTypes);
        }

        [HttpGet("active")]
        public async Task<IActionResult> GetActive()
        {
            var entitlementTypes = await _entitlementTypeService.GetActiveAsync();
            return Ok(entitlementTypes);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var entitlementType = await _entitlementTypeService.GetByIdAsync(id);
            if (entitlementType == null)
                return NotFound();
            
            return Ok(entitlementType);
        }

        [HttpPost]
        [Authorize(Roles = "Manager")]
        public async Task<IActionResult> Create([FromBody] CreateEntitlementTypeDto dto)
        {
            try
            {
                var created = await _entitlementTypeService.CreateAsync(dto);
                return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
            catch (InvalidOperationException ex)
            {
                return Conflict(new { message = ex.Message });
            }
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Manager,Coordinator")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateEntitlementTypeDto dto)
        {
            try
            {
                var updated = await _entitlementTypeService.UpdateAsync(id, dto);
                return Ok(updated);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
            catch (InvalidOperationException ex)
            {
                return NotFound(new { message = ex.Message });
            }
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Manager")]
        public async Task<IActionResult> Delete(int id)
        {
            var deleted = await _entitlementTypeService.DeleteAsync(id);
            if (!deleted)
                return NotFound();
            
            return NoContent();
        }
    }
}