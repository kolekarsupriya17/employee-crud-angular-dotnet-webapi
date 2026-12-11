# Angular CRUD with ASP.NET Core Web API

Full-stack Employee Management CRUD web application built as a single monorepo using **Angular** for the frontend and **ASP.NET Core Web API** with **SQL Server** for the backend.

## Project Structure

- BackendAPI/ - ASP.NET Core Web API source code (.NET)
  - Controllers/ - EmployeeAPIController.cs
  - Models/ - EmployeesDetail.cs, EmployeeManagementContext.cs
  - Properties/ - launchSettings.json
  - appsettings.json, appsettings.Development.json, ASPCoreWebAPICRUD.csproj, ASPCoreWebAPICRUD.http, Program.cs
- src/ - Angular frontend source code (src/app/services/employeeservice.ts and UI components)
- Root config files - angular.json, package.json, README.md

Note: Build folders (bin/, obj/, dist/), node_modules/, and PublishProfiles/ are excluded from the repository to keep it clean.

## Tech Stack

- **Frontend:** Angular, TypeScript, HTML5, CSS3
- **Backend:** ASP.NET Core Web API, C#, Entity Framework Core
- **Database:** SQL Server
- **Local Hosting:** IIS (Backend on port 8081, Frontend on port 8082)

## Setup Guide

### Backend (.NET Web API)

1. Open the source files in BackendAPI/ using Visual Studio or .NET SDK.
2. Configure the SQL Server connection string in appsettings.json and appsettings.Development.json.
3. Enable CORS in Program.cs if accessing from another local port/origin.
4. Run or host the API on IIS port 8081 (for example: http://localhost:8081/api/EmployeeAPI).

### Frontend (Angular)

1. Install dependencies from the repository root:

npm install

2. Verify the API URL in src/app/services/employeeservice.ts (http://localhost:8081/api/EmployeeAPI).
3. Start the dev server or build for IIS port 8082:

ng serve

ng build

## Features

- View employee records
- Create, update, and delete employee records via REST API
- Unified monorepo containing both Angular frontend and ASP.NET Core Web API backend
