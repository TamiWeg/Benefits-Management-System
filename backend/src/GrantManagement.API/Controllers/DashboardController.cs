using GrantManagement.Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;

namespace GrantManagement.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class DashboardController : ControllerBase
    {
        private readonly IDashboardService _dashboardService;

        public DashboardController(IDashboardService dashboardService)
        {
            _dashboardService = dashboardService;
        }

        [HttpGet("card-statistics")]
        public async Task<IActionResult> GetCardIssuanceStatistics()
        {
            var statistics = await _dashboardService.GetCardIssuanceStatisticsAsync();
            return Ok(statistics);
        }

        [HttpGet("representative-production")]
        public async Task<IActionResult> GetRepresentativeProduction()
        {
            var production = await _dashboardService.GetRepresentativeProductionAsync();
            return Ok(production);
        }

        [HttpGet("user-statistics")]
        public async Task<IActionResult> GetUserStatistics()
        {
            var statistics = await _dashboardService.GetUserStatisticsAsync();
            return Ok(statistics);
        }

        [HttpGet("statistics")]
        public async Task<IActionResult> GetDashboardStatistics()
        {
            var statistics = await _dashboardService.GetDashboardStatisticsAsync();
            return Ok(statistics);
        }
    }
}