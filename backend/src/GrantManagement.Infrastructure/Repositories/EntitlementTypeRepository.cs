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
    public class EntitlementTypeRepository : IEntitlementTypeRepository
    {
        private readonly AppDbContext _context;

        public EntitlementTypeRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<EntitlementType>> GetAllAsync()
        {
            return await _context.EntitlementTypes
                .OrderBy(et => et.Name)
                .ToListAsync();
        }

        public async Task<IEnumerable<EntitlementType>> GetActiveAsync()
        {
            return await _context.EntitlementTypes
                .Where(et => et.IsActive)
                .OrderBy(et => et.Name)
                .ToListAsync();
        }

        public async Task<EntitlementType?> GetByIdAsync(int id)
        {
            return await _context.EntitlementTypes
                .FirstOrDefaultAsync(et => et.Id == id);
        }

        public async Task<EntitlementType?> GetByNameAsync(string name)
        {
            return await _context.EntitlementTypes
                .FirstOrDefaultAsync(et => et.Name.ToLower() == name.ToLower());
        }

        public async Task<EntitlementType> AddAsync(EntitlementType entitlementType)
        {
            entitlementType.CreatedAt = DateTime.UtcNow;
            entitlementType.UpdatedAt = DateTime.UtcNow;
            
            _context.EntitlementTypes.Add(entitlementType);
            await _context.SaveChangesAsync();
            return entitlementType;
        }

        public async Task<EntitlementType> UpdateAsync(EntitlementType entitlementType)
        {
            entitlementType.UpdatedAt = DateTime.UtcNow;
            
            _context.EntitlementTypes.Update(entitlementType);
            await _context.SaveChangesAsync();
            return entitlementType;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var entitlementType = await GetByIdAsync(id);
            if (entitlementType == null)
                return false;

            _context.EntitlementTypes.Remove(entitlementType);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> ExistsAsync(string name)
        {
            return await _context.EntitlementTypes
                .AnyAsync(et => et.Name.ToLower() == name.ToLower());
        }
    }
}