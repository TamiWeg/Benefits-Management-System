@echo off
echo Starting Grant Management Backend (Production)...
cd src\GrantManagement.API
dotnet ef database update
dotnet run --environment Production