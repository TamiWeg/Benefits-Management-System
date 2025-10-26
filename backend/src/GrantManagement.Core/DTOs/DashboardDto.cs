namespace GrantManagement.Core.DTOs
{
    public class CardIssuanceStatisticsDto
    {
        public int IssuedCount { get; set; }
        public int NotIssuedCount { get; set; }
        public int TotalCount { get; set; }
        public double IssuedPercentage { get; set; }
        public double NotIssuedPercentage { get; set; }
    }

    public class RepresentativeProductionDto
    {
        public int UserId { get; set; }
        public string RepresentativeName { get; set; } = string.Empty;
        public int CardsProduced { get; set; }
    }

    public class UserStatisticsDto
    {
        public int TotalUsers { get; set; }
        public int ActiveAdmins { get; set; }
        public int ActiveCoordinators { get; set; }
        public int ActiveClerks { get; set; }
    }

    public class DashboardStatisticsDto
    {
        public CardIssuanceStatisticsDto CardIssuanceStats { get; set; } = new();
        public List<RepresentativeProductionDto> RepresentativeProduction { get; set; } = new();
        public UserStatisticsDto UserStats { get; set; } = new();
    }
}