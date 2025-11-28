# ASP.NET Core MVC Todo App

ASP.NET Core MVC application. This project was made to familiarize with the MVC structure.

## Features

- ASP.NET Core 8.0 MVC
- Entity Framework Core (InMemory Database)
- Dynamic CRUD operations with jQuery
- Responsive design
- Filtering (All, Active, Completed)

## Project Structure

```
TodoApp/
├── Controllers/        # MVC Controllers
├── Models/            # Domain Models
├── Views/             # Razor Views
├── Data/              # DbContext
└── wwwroot/           # Static files (CSS, JS)
```

## Running the Application

```bash
dotnet restore
dotnet run
```

Open `http://localhost:5000` in your browser.
