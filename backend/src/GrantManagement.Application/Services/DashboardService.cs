using GrantManagement.Core.DTOs;
using GrantManagement.Core.Interfaces;
using GrantManagement.Core.Enums;
using GrantManagement.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace GrantManagement.Application.Services
{
    public class DashboardService : IDashboardService
    {
        private readonly AppDbContext _context;

        public DashboardService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<CardIssuanceStatisticsDto> GetCardIssuanceStatisticsAsync()
        {
            var beneficiaries = await _context.Beneficiaries.ToListAsync();
            
            var issuedCount = beneficiaries.Count(b => !string.IsNullOrEmpty(b.CardNumber));
            var notIssuedCount = beneficiaries.Count(b => string.IsNullOrEmpty(b.CardNumber));
            var totalCount = beneficiaries.Count;

            return new CardIssuanceStatisticsDto
            {
                IssuedCount = issuedCount,
                NotIssuedCount = notIssuedCount,
                TotalCount = totalCount,
                IssuedPercentage = totalCount > 0 ? (double)issuedCount / totalCount * 100 : 0,
                NotIssuedPercentage = totalCount > 0 ? (double)notIssuedCount / totalCount * 100 : 0
            };
        }

        public async Task<List<RepresentativeProductionDto>> GetRepresentativeProductionAsync()
        {
            // Only include beneficiaries where the UpdatedByUserId still exists in Users table
            var result = await _context.Beneficiaries
                .Where(b => b.UpdatedByUserId != null && !string.IsNullOrEmpty(b.CardNumber))
                .Join(_context.Users, 
                      b => b.UpdatedByUserId, 
                      u => u.Id, 
                      (b, u) => new { Beneficiary = b, User = u })
                .GroupBy(x => x.User.Id)
                .Select(g => new RepresentativeProductionDto
                {
                    UserId = g.Key,
                    RepresentativeName = g.First().User.FullName,
                    CardsProduced = g.Count()
                })
                .OrderByDescending(r => r.CardsProduced)
                .ToListAsync();

            return result;
        }

        public async Task<UserStatisticsDto> GetUserStatisticsAsync()
        {
            try
            {
                var users = await _context.Users.ToListAsync();
                
                // Enhanced debug logging
                System.Console.WriteLine($"=== USER STATISTICS DEBUG ===");
                System.Console.WriteLine($"Total users found: {users.Count}");
                System.Console.WriteLine($"UserRole enum values: Manager={UserRole.Manager}({(int)UserRole.Manager}), Coordinator={UserRole.Coordinator}({(int)UserRole.Coordinator}), Clerk={UserRole.Clerk}({(int)UserRole.Clerk})");
                
                if (users.Count == 0)
                {
                    System.Console.WriteLine("WARNING: No users found in database!");
                }
                else
                {
                    foreach (var user in users)
                    {
                        System.Console.WriteLine($"User: {user.FullName} | Email: {user.Email} | Role: {user.Role} | Role Value: {(int)user.Role}");
                    }
                }
                
                var totalUsers = users.Count;
                var activeAdmins = users.Count(u => u.Role == UserRole.Manager);
                var activeCoordinators = users.Count(u => u.Role == UserRole.Coordinator);
                var activeClerks = users.Count(u => u.Role == UserRole.Clerk);
                
                System.Console.WriteLine($"Calculated stats:");
                System.Console.WriteLine($"  Total: {totalUsers}");
                System.Console.WriteLine($"  Admins (Manager): {activeAdmins}");
                System.Console.WriteLine($"  Coordinators: {activeCoordinators}");
                System.Console.WriteLine($"  Clerks: {activeClerks}");
                System.Console.WriteLine($"=== END DEBUG ===");
                
                return new UserStatisticsDto
                {
                    TotalUsers = totalUsers,
                    ActiveAdmins = activeAdmins,
                    ActiveCoordinators = activeCoordinators,
                    ActiveClerks = activeClerks
                };
            }
            catch (Exception ex)
            {
                System.Console.WriteLine($"ERROR in GetUserStatisticsAsync: {ex.Message}");
                System.Console.WriteLine($"Stack trace: {ex.StackTrace}");
                throw;
            }
        }

        public async Task<DashboardStatisticsDto> GetDashboardStatisticsAsync()
        {
            var cardStats = await GetCardIssuanceStatisticsAsync();
            var representativeProduction = await GetRepresentativeProductionAsync();
            var userStats = await GetUserStatisticsAsync();

            return new DashboardStatisticsDto
            {
                CardIssuanceStats = cardStats,
                RepresentativeProduction = representativeProduction,
                UserStats = userStats
            };
        }
    }
}