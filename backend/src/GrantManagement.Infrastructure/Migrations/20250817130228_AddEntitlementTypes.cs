using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace GrantManagement.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class AddEntitlementTypes : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "EntitlementTypeId",
                table: "Beneficiaries",
                type: "int",
                nullable: true);

            migrationBuilder.CreateTable(
                name: "EntitlementTypes",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    Description = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    IsActive = table.Column<bool>(type: "bit", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_EntitlementTypes", x => x.Id);
                });

            migrationBuilder.InsertData(
                table: "EntitlementTypes",
                columns: new[] { "Id", "CreatedAt", "Description", "IsActive", "Name", "UpdatedAt" },
                values: new object[,]
                {
                    { 1, new DateTime(2025, 8, 17, 13, 2, 27, 586, DateTimeKind.Utc).AddTicks(6205), "Social welfare benefits", true, "Welfare", new DateTime(2025, 8, 17, 13, 2, 27, 586, DateTimeKind.Utc).AddTicks(6207) },
                    { 2, new DateTime(2025, 8, 17, 13, 2, 27, 586, DateTimeKind.Utc).AddTicks(6209), "National insurance benefits", true, "National Insurance", new DateTime(2025, 8, 17, 13, 2, 27, 586, DateTimeKind.Utc).AddTicks(6210) },
                    { 3, new DateTime(2025, 8, 17, 13, 2, 27, 586, DateTimeKind.Utc).AddTicks(6211), "Disability benefits", true, "Disability", new DateTime(2025, 8, 17, 13, 2, 27, 586, DateTimeKind.Utc).AddTicks(6211) },
                    { 4, new DateTime(2025, 8, 17, 13, 2, 27, 586, DateTimeKind.Utc).AddTicks(6212), "Housing assistance benefits", true, "Housing Assistance", new DateTime(2025, 8, 17, 13, 2, 27, 586, DateTimeKind.Utc).AddTicks(6213) },
                    { 5, new DateTime(2025, 8, 17, 13, 2, 27, 586, DateTimeKind.Utc).AddTicks(6214), "Child allowance benefits", true, "Child Allowance", new DateTime(2025, 8, 17, 13, 2, 27, 586, DateTimeKind.Utc).AddTicks(6214) }
                });

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "CreatedAt", "PasswordHash", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 8, 17, 13, 2, 27, 584, DateTimeKind.Utc).AddTicks(9759), "$2a$11$J8rL7qLMcmpLA7WODnSDtu8MBIEOp2OoAfG1h.Ljnn.oLhHldkvMG", new DateTime(2025, 8, 17, 13, 2, 27, 584, DateTimeKind.Utc).AddTicks(9765) });

            migrationBuilder.CreateIndex(
                name: "IX_Beneficiaries_EntitlementTypeId",
                table: "Beneficiaries",
                column: "EntitlementTypeId");

            migrationBuilder.CreateIndex(
                name: "IX_EntitlementTypes_Name",
                table: "EntitlementTypes",
                column: "Name",
                unique: true);

            migrationBuilder.AddForeignKey(
                name: "FK_Beneficiaries_EntitlementTypes_EntitlementTypeId",
                table: "Beneficiaries",
                column: "EntitlementTypeId",
                principalTable: "EntitlementTypes",
                principalColumn: "Id",
                onDelete: ReferentialAction.SetNull);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Beneficiaries_EntitlementTypes_EntitlementTypeId",
                table: "Beneficiaries");

            migrationBuilder.DropTable(
                name: "EntitlementTypes");

            migrationBuilder.DropIndex(
                name: "IX_Beneficiaries_EntitlementTypeId",
                table: "Beneficiaries");

            migrationBuilder.DropColumn(
                name: "EntitlementTypeId",
                table: "Beneficiaries");

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "CreatedAt", "PasswordHash", "UpdatedAt" },
                values: new object[] { new DateTime(2025, 8, 13, 10, 23, 47, 492, DateTimeKind.Utc).AddTicks(591), "$2a$11$FQkNeRGJdlDjdu8UbvNLWeqhR96o/.nA/OQ4rp0/u8YvxEdd7rd16", new DateTime(2025, 8, 13, 10, 23, 47, 492, DateTimeKind.Utc).AddTicks(596) });
        }
    }
}
