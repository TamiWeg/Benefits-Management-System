using GrantManagement.Core.DTOs;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace GrantManagement.Core.Interfaces
{
    public interface IDashboardService
    {
        Task<CardIssuanceStatisticsDto> GetCardIssuanceStatisticsAsync();
        Task<List<RepresentativeProductionDto>> GetRepresentativeProductionAsync();
        Task<UserStatisticsDto> GetUserStatisticsAsync();
        Task<DashboardStatisticsDto> GetDashboardStatisticsAsync();
    }
}