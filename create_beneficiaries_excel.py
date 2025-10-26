import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from datetime import datetime

# Create a new workbook and select the active sheet
wb = openpyxl.Workbook()
ws = wb.active
ws.title = "Beneficiaries"

# Define headers including the new Entitlement Type column
headers = [
    "Last Name",
    "First Name", 
    "Phone",
    "Email",
    "National ID",
    "Address",
    "Number of People",
    "Card Number",
    "Entitlement Type"
]

# Sample data for 6 beneficiaries with various entitlement types
beneficiaries_data = [
    ["Cohen", "David", "050-2345678", "david.cohen@email.com", "987654321", "45 King David St, Jerusalem", 4, "CARD001", "Welfare"],
    ["Levy", "Sarah", "052-3456789", "sarah.levy@email.com", "876543210", "12 Herzl Blvd, Tel Aviv", 2, "CARD002", "National Insurance"],
    ["Mizrahi", "Yossi", "054-4567890", "yossi.mizrahi@email.com", "765432109", "78 Ben Yehuda St, Haifa", 3, "", "Disability"],
    ["Peretz", "Rachel", "053-5678901", "rachel.peretz@email.com", "654321098", "23 Rothschild Ave, Tel Aviv", 5, "CARD003", "Housing Assistance"],
    ["Goldberg", "Michael", "058-6789012", "michael.goldberg@email.com", "543210987", "90 Jaffa Road, Jerusalem", 1, "", "Child Allowance"],
    ["Shapiro", "Leah", "050-7890123", "leah.shapiro@email.com", "432109876", "56 Dizengoff St, Tel Aviv", 3, "CARD004", "Education Support"]
]

# Style definitions
header_font = Font(bold=True, color="FFFFFF", size=11)
header_fill = PatternFill(start_color="366092", end_color="366092", fill_type="solid")
header_alignment = Alignment(horizontal="center", vertical="center")

# Border style
thin_border = Border(
    left=Side(style='thin'),
    right=Side(style='thin'),
    top=Side(style='thin'),
    bottom=Side(style='thin')
)

# Write headers with styling
for col, header in enumerate(headers, 1):
    cell = ws.cell(row=1, column=col, value=header)
    cell.font = header_font
    cell.fill = header_fill
    cell.alignment = header_alignment
    cell.border = thin_border

# Write data
for row_idx, beneficiary in enumerate(beneficiaries_data, 2):
    for col_idx, value in enumerate(beneficiary, 1):
        cell = ws.cell(row=row_idx, column=col_idx, value=value)
        cell.border = thin_border
        # Center align number columns
        if col_idx in [7]:  # Number of People column
            cell.alignment = Alignment(horizontal="center")

# Adjust column widths for better readability
column_widths = {
    'A': 15,  # Last Name
    'B': 15,  # First Name
    'C': 15,  # Phone
    'D': 25,  # Email
    'E': 12,  # National ID
    'F': 30,  # Address
    'G': 15,  # Number of People
    'H': 12,  # Card Number
    'I': 18   # Entitlement Type
}

for column, width in column_widths.items():
    ws.column_dimensions[column].width = width

# Add alternating row colors for better readability
light_fill = PatternFill(start_color="F2F2F2", end_color="F2F2F2", fill_type="solid")
for row_num in range(2, len(beneficiaries_data) + 2):
    if row_num % 2 == 0:
        for col_num in range(1, len(headers) + 1):
            cell = ws.cell(row=row_num, column=col_num)
            cell.fill = light_fill

# Save the workbook
output_file = "beneficiaries_import_sample.xlsx"
wb.save(output_file)
print(f"Excel file '{output_file}' has been created successfully!")
print(f"Location: C:\\Users\\TOSHIBA\\Desktop\\project-claude-code\\{output_file}")
print("\nThe file contains 6 beneficiaries with the following entitlement types:")
print("- Welfare")
print("- National Insurance") 
print("- Disability")
print("- Housing Assistance")
print("- Child Allowance")
print("- Education Support")