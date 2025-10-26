# Grant Management System

## Project Structure

```
project-claude-code/
├── backend/                    # .NET 8 Backend
│   ├── src/
│   │   ├── GrantManagement.API/           # Web API Layer
│   │   ├── GrantManagement.Core/          # Domain Entities & Interfaces
│   │   ├── GrantManagement.Application/   # Business Logic
│   │   └── GrantManagement.Infrastructure/ # Data Access & External Services
│   ├── logs/                              # Application logs (created at runtime)
│   └── GrantManagement.sln
└── frontend/                   # React + Vite + TypeScript Frontend
    ├── src/
    │   ├── components/         # React Components
    │   ├── contexts/          # Context API State Management
    │   ├── services/          # API Service Layer
    │   ├── types/            # TypeScript Type Definitions
    │   └── config/           # Configuration Files
    ├── .env.development
    └── .env.production
```

## Prerequisites

- .NET 8 SDK
- Node.js (v20+)
- SQL Server Express with instance: `DESKTOP-FG23T1L\SQLEXPRESS`
- Visual Studio 2022 (optional, for backend development)

## Database Setup

The application uses Entity Framework Code First. The database will be created automatically when you run the application for the first time.

**Connection Strings:**
- Development: `Database=GrantManagementDev`
- Production: `Database=GrantManagementProd`

## Running the Application

### Backend (.NET 8)

#### Development Mode
```bash
cd backend
run-dev.bat
```
The API will be available at: `http://localhost:5000`

#### Production Mode
```bash
cd backend
run-prod.bat
```

### Frontend (React + Vite)

#### Development Mode
```bash
cd frontend
npm install  # First time only
run-dev.bat
```
The frontend will be available at: `http://localhost:5173`

#### Production Build
```bash
cd frontend
run-prod.bat
```

## Features

### Backend
- ✅ Clean Architecture with separation of concerns
- ✅ Entity Framework Core with SQL Server
- ✅ Serilog logging with daily file rotation
- ✅ Environment-specific configurations (Dev/Prod)
- ✅ CORS configured for frontend communication
- ✅ Swagger/OpenAPI documentation
- ✅ Repository pattern implementation

### Frontend
- ✅ React 18 with TypeScript
- ✅ Vite for fast development and building
- ✅ Context API for state management
- ✅ Axios for API communication
- ✅ Environment-based configuration
- ✅ Test CRUD operations UI

## Test Functionality

The application includes a simple test feature to verify end-to-end connectivity:
1. Add test items to the database
2. View all items
3. Delete items
4. All operations are logged to daily log files

## Environment Configuration

### Backend
- `appsettings.Development.json` - Development settings
- `appsettings.Production.json` - Production settings

### Frontend
- `.env.development` - Development environment variables
- `.env.production` - Production environment variables

## Logs

Application logs are written to:
- Location: `backend/logs/`
- Format: `log-YYYYMMDD.txt`
- Retention: 30 days
- Levels: Debug (Dev), Information (Prod)

## API Endpoints

- `GET /api/test` - Get all test items
- `GET /api/test/{id}` - Get specific test item
- `POST /api/test` - Create new test item
- `PUT /api/test/{id}` - Update test item
- `DELETE /api/test/{id}` - Delete test item

## Next Steps

This is a foundation project. The test entities and endpoints should be replaced with actual grant management functionality:
- User authentication and authorization
- Grant applications
- Beneficiary management
- Approval workflows
- Reporting and analytics