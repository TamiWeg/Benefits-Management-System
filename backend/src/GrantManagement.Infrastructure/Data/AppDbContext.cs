using Microsoft.EntityFrameworkCore;
using GrantManagement.Core.Entities;
using GrantManagement.Core.Enums;

namespace GrantManagement.Infrastructure.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<User> Users { get; set; }
        public DbSet<Beneficiary> Beneficiaries { get; set; }
        public DbSet<EntitlementType> EntitlementTypes { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            
            modelBuilder.Entity<User>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.FullName).IsRequired().HasMaxLength(100);
                entity.Property(e => e.Email).IsRequired().HasMaxLength(255);
                entity.Property(e => e.Phone).IsRequired().HasMaxLength(20);
                entity.Property(e => e.PasswordHash).IsRequired();
                entity.Property(e => e.Role).IsRequired().HasConversion<int>();
                entity.Property(e => e.CreatedAt).IsRequired();
                entity.Property(e => e.UpdatedAt).IsRequired();

                entity.HasIndex(e => e.FullName).IsUnique();
                entity.HasIndex(e => e.Email).IsUnique();
            });

            // Seed initial admin user
            var adminUser = new User
            {
                Id = 1,
                FullName = "System Administrator",
                Email = "admin@grantmanagement.com",
                Phone = "050-1234567",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("admin123"),
                Role = UserRole.Manager,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            modelBuilder.Entity<User>().HasData(adminUser);

            // Configure Beneficiary entity
            modelBuilder.Entity<Beneficiary>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.NationalId).IsRequired().HasMaxLength(20);
                entity.Property(e => e.NumberOfPeople).IsRequired();
                entity.Property(e => e.LastName).HasMaxLength(100);
                entity.Property(e => e.FirstName).HasMaxLength(100);
                entity.Property(e => e.Phone).HasMaxLength(20);
                entity.Property(e => e.Email).HasMaxLength(255);
                entity.Property(e => e.Address).HasMaxLength(500);
                entity.Property(e => e.CardNumber).HasMaxLength(50);
                entity.Property(e => e.CreatedAt).IsRequired();
                entity.Property(e => e.UpdatedAt).IsRequired();

                entity.HasIndex(e => e.NationalId).IsUnique();
                entity.HasIndex(e => e.CardNumber);
                entity.HasIndex(e => new { e.LastName, e.FirstName });
                
                entity.HasOne(e => e.EntitlementType)
                    .WithMany(et => et.Beneficiaries)
                    .HasForeignKey(e => e.EntitlementTypeId)
                    .OnDelete(DeleteBehavior.SetNull);
            });

            // Configure EntitlementType entity
            modelBuilder.Entity<EntitlementType>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Name).IsRequired().HasMaxLength(100);
                entity.Property(e => e.Description).HasMaxLength(500);
                entity.Property(e => e.IsActive).IsRequired();
                entity.Property(e => e.CreatedAt).IsRequired();
                entity.Property(e => e.UpdatedAt).IsRequired();

                entity.HasIndex(e => e.Name).IsUnique();
            });

            // Seed initial entitlement types
            var entitlementTypes = new[]
            {
                new EntitlementType
                {
                    Id = 1,
                    Name = "Welfare",
                    Description = "Social welfare benefits",
                    IsActive = true,
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                },
                new EntitlementType
                {
                    Id = 2,
                    Name = "National Insurance",
                    Description = "National insurance benefits",
                    IsActive = true,
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                },
                new EntitlementType
                {
                    Id = 3,
                    Name = "Disability",
                    Description = "Disability benefits",
                    IsActive = true,
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                },
                new EntitlementType
                {
                    Id = 4,
                    Name = "Housing Assistance",
                    Description = "Housing assistance benefits",
                    IsActive = true,
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                },
                new EntitlementType
                {
                    Id = 5,
                    Name = "Child Allowance",
                    Description = "Child allowance benefits",
                    IsActive = true,
                    CreatedAt = DateTime.UtcNow,
                    UpdatedAt = DateTime.UtcNow
                }
            };

            modelBuilder.Entity<EntitlementType>().HasData(entitlementTypes);
        }
    }
}