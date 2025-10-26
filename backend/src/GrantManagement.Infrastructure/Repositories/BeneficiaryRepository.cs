using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using GrantManagement.Core.Entities;
using GrantManagement.Core.Interfaces;
using GrantManagement.Infrastructure.Data;

namespace GrantManagement.Infrastructure.Repositories
{
    public class BeneficiaryRepository : IBeneficiaryRepository
    {
        private readonly AppDbContext _context;

        public BeneficiaryRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Beneficiary>> GetAllAsync()
        {
            return await _context.Beneficiaries
                .Include(b => b.EntitlementType)
                .OrderBy(b => b.LastName)
                .ThenBy(b => b.FirstName)
                .ToListAsync();
        }

        public async Task<IEnumerable<Beneficiary>> SearchAsync(string searchTerm)
        {
            if (string.IsNullOrWhiteSpace(searchTerm))
                return await GetAllAsync();

            searchTerm = searchTerm.ToLower();

            return await _context.Beneficiaries
                .Include(b => b.EntitlementType)
                .Where(b => 
                    (b.LastName != null && b.LastName.ToLower().Contains(searchTerm)) ||
                    (b.FirstName != null && b.FirstName.ToLower().Contains(searchTerm)) ||
                    (b.Phone != null && b.Phone.ToLower().Contains(searchTerm)) ||
                    (b.Email != null && b.Email.ToLower().Contains(searchTerm)) ||
                    b.NationalId.ToLower().Contains(searchTerm) ||
                    (b.Address != null && b.Address.ToLower().Contains(searchTerm)) ||
                    (b.CardNumber != null && b.CardNumber.ToLower().Contains(searchTerm)) ||
                    b.NumberOfPeople.ToString().Contains(searchTerm))
                .OrderBy(b => b.LastName)
                .ThenBy(b => b.FirstName)
                .ToListAsync();
        }

        public async Task<Beneficiary?> GetByIdAsync(int id)
        {
            return await _context.Beneficiaries
                .Include(b => b.EntitlementType)
                .FirstOrDefaultAsync(b => b.Id == id);
        }

        public async Task<Beneficiary?> GetByNationalIdAsync(string nationalId)
        {
            return await _context.Beneficiaries
                .Include(b => b.EntitlementType)
                .FirstOrDefaultAsync(b => b.NationalId == nationalId);
        }

        public async Task<bool> ExistsAsync(string nationalId)
        {
            return await _context.Beneficiaries
                .AnyAsync(b => b.NationalId == nationalId);
        }

        public async Task<bool> CardExistsAsync(string cardNumber)
        {
            if (string.IsNullOrWhiteSpace(cardNumber))
                return false;
                
            return await _context.Beneficiaries
                .AnyAsync(b => b.CardNumber != null && b.CardNumber == cardNumber);
        }

        public async Task<Beneficiary> AddAsync(Beneficiary beneficiary)
        {
            beneficiary.CreatedAt = DateTime.UtcNow;
            beneficiary.UpdatedAt = DateTime.UtcNow;
            _context.Beneficiaries.Add(beneficiary);
            await _context.SaveChangesAsync();
            return beneficiary;
        }

        public async Task<IEnumerable<Beneficiary>> AddRangeAsync(IEnumerable<Beneficiary> beneficiaries)
        {
            var beneficiaryList = beneficiaries.ToList();
            var now = DateTime.UtcNow;
            
            foreach (var beneficiary in beneficiaryList)
            {
                beneficiary.CreatedAt = now;
                beneficiary.UpdatedAt = now;
            }
            
            _context.Beneficiaries.AddRange(beneficiaryList);
            await _context.SaveChangesAsync();
            return beneficiaryList;
        }

        public async Task UpdateAsync(Beneficiary beneficiary)
        {
            beneficiary.UpdatedAt = DateTime.UtcNow;
            _context.Entry(beneficiary).State = EntityState.Modified;
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(Beneficiary beneficiary)
        {
            _context.Beneficiaries.Remove(beneficiary);
            await _context.SaveChangesAsync();
        }

        public async Task<int> GetCountAsync()
        {
            return await _context.Beneficiaries.CountAsync();
        }

        public async Task<IEnumerable<string>> GetDuplicateNationalIdsAsync(IEnumerable<string> nationalIds)
        {
            var nationalIdList = nationalIds.ToList();
            return await _context.Beneficiaries
                .Where(b => nationalIdList.Contains(b.NationalId))
                .Select(b => b.NationalId)
                .Distinct()
                .ToListAsync();
        }
    }
}