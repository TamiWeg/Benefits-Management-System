@echo off
echo Starting Grant Management Backend (Development)...
cd src\GrantManagement.API
dotnet ef database update
dotnet run --environment Development