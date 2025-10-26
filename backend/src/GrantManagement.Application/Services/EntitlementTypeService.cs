using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using GrantManagement.Core.DTOs;
using GrantManagement.Core.Entities;
using GrantManagement.Core.Interfaces;

namespace GrantManagement.Application.Services
{
    public class EntitlementTypeService : IEntitlementTypeService
    {
        private readonly IEntitlementTypeRepository _repository;

        public EntitlementTypeService(IEntitlementTypeRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<EntitlementTypeDto>> GetAllAsync()
        {
            var entitlementTypes = await _repository.GetAllAsync();
            return entitlementTypes.Select(MapToDto);
        }

        public async Task<IEnumerable<EntitlementTypeDto>> GetActiveAsync()
        {
            var entitlementTypes = await _repository.GetActiveAsync();
            return entitlementTypes.Select(MapToDto);
        }

        public async Task<EntitlementTypeDto?> GetByIdAsync(int id)
        {
            var entitlementType = await _repository.GetByIdAsync(id);
            return entitlementType != null ? MapToDto(entitlementType) : null;
        }

        public async Task<EntitlementTypeDto> CreateAsync(CreateEntitlementTypeDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Name))
                throw new ArgumentException("Entitlement type name is required");

            var exists = await _repository.ExistsAsync(dto.Name);
            if (exists)
                throw new InvalidOperationException($"Entitlement type '{dto.Name}' already exists");

            var entitlementType = new EntitlementType
            {
                Name = dto.Name,
                Description = dto.Description,
                IsActive = true
            };

            var created = await _repository.AddAsync(entitlementType);
            return MapToDto(created);
        }

        public async Task<EntitlementTypeDto> UpdateAsync(int id, UpdateEntitlementTypeDto dto)
        {
            var entitlementType = await _repository.GetByIdAsync(id);
            if (entitlementType == null)
                throw new InvalidOperationException($"Entitlement type with ID {id} not found");

            if (string.IsNullOrWhiteSpace(dto.Name))
                throw new ArgumentException("Entitlement type name is required");

            if (entitlementType.Name.ToLower() != dto.Name.ToLower())
            {
                var exists = await _repository.ExistsAsync(dto.Name);
                if (exists)
                    throw new InvalidOperationException($"Entitlement type '{dto.Name}' already exists");
            }

            entitlementType.Name = dto.Name;
            entitlementType.Description = dto.Description;
            entitlementType.IsActive = dto.IsActive;

            var updated = await _repository.UpdateAsync(entitlementType);
            return MapToDto(updated);
        }

        public async Task<bool> DeleteAsync(int id)
        {
            return await _repository.DeleteAsync(id);
        }

        private EntitlementTypeDto MapToDto(EntitlementType entitlementType)
        {
            return new EntitlementTypeDto
            {
                Id = entitlementType.Id,
                Name = entitlementType.Name,
                Description = entitlementType.Description,
                IsActive = entitlementType.IsActive,
                CreatedAt = entitlementType.CreatedAt,
                UpdatedAt = entitlementType.UpdatedAt
            };
        }
    }
}