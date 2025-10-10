# OrderingApp

OrderingApp is a small example application demonstrating a vertical-slices + service-based backend with a simple Angular frontend. The backend (`OrderingAPI`) provides order management and catalog features, uses EF Core with PostgreSQL, and implements domain events and a lightweight DDD-style aggregate approach.

## Project structure

- `OrderingAPI/` - Backend API (ASP.NET Core, FastEndpoints)
  - `Data` - `AppDbContext` (EF Core), migrations
  - `Domain` - domain entities and domain events
  - `Features` - vertical-slice endpoints grouped by feature (Orders, Catalog)
  - `Services` - application/service layer (business logic and orchestration)
  - `Infrastructure` - domain event dispatcher implementation
  - `Extensions` - DI and startup helper

- `OrderingApp.WebPresentation/` - Frontend (Angular) — consumes backend endpoints and shows catalog/orders UI.

## Backend architecture (summary)

The backend follows a hybrid vertical-slices + service pattern:

- Endpoints (FastEndpoints) are thin HTTP adapters: they validate/bind incoming requests and delegate to service methods.
- Services (e.g. `IOrderService`, `ICatalogService`) contain the application/business logic and orchestrate persistence through EF Core.
- Domain entities (in `Domain.Entities`) implement small aggregates and can raise domain events via `IHasDomainEvents`.
- Domain events are dispatched after a successful DB commit by `AppDbContext.SaveChangesAsync` which collects events and calls `IDomainEventDispatcher`.
- `DomainEventDispatcher` resolves and invokes `IDomainEventHandler<T>` implementations that perform side effects (logging, integration events, etc.).
- Database-level logic: a migration adds a `Subtotal` column and a stored generated `Total` column on `Orders`. A PL/pgSQL trigger function updates `Subtotal` when `OrderItems` change.

This arrangement keeps HTTP, application, and domain concerns separated while still being pragmatic for small apps.

## Technologies

- .NET 10 (C# 14)
- ASP.NET Core with FastEndpoints
- Entity Framework Core (Npgsql for PostgreSQL)
- Angular (frontend)
- PostgreSQL (with DB triggers and a generated column)

## Implemented features (backend)

- Orders
  - Create order with optional initial items (endpoint and `IOrderService.CreateOrder`)
  - Add item to order (`IOrderService.AddItemToOrder` + endpoint)
  - Remove item from order (`IOrderService.RemoveItemFromOrder`)
  - Read order by id (endpoint delegates to `IOrderService.GetByIdAsync`)
  - Read paged list of orders with filtering and sorting (`IOrderService.GetPagedOrdersAsync`) and counts
  - `Subtotal` persisted in DB and `Total` implemented as a stored/generated column (Postgres)
  - Domain events: `OrderItemAdded`, `OrderCreated` are raised by the service and dispatched after commit
  - Sample domain event handlers registered and logging side effects implemented

- Catalog
  - Create catalog item (`ICatalogService.CreateAsync` + endpoint)
  - Paged catalog listing with filtering/sorting (`ICatalogService.GetPagedAsync`) + count endpoint

- Infrastructure
  - Domain event dispatcher `OrderingAPI.Infrastructure.DomainEventDispatcher`
  - DI registrations for services and event handlers in `OrderingAPI/Extensions/ServiceExtensions.cs`

## Frontend notes

- The Angular frontend consumes the backend endpoints. Models expect `subtotal`, `vatAmount`, and `total` to be provided by the backend — frontend does not recalculate totals.
- The frontend uses paged endpoints for catalog and orders and shows recent items and counts.

## How to run (backend)

1. Ensure a PostgreSQL instance is available and connection string set in `appsettings.json` under `ConnectionStrings:DefaultConnection`.
2. From `OrderingAPI` project directory:
   - Restore and build: `dotnet build`
   - Apply migrations: `dotnet ef database update` (or the app will initialize DB on startup when configured)
   - Run: `dotnet run`

The API will expose endpoints under `/api/catalog` and `/api/orders`.

## Useful endpoints (examples)

- GET `/api/catalog` - paged catalog items
- POST `/api/catalog` - create catalog item
- GET `/api/catalog/count` - catalog count
- POST `/api/orders` - create order
- POST `/api/orders/add-item` - add item to order
- GET `/api/orders/{id}` - get order by id
- GET `/api/orders` - get paged orders
- GET `/api/orders/count` - orders count

(Refer to the `Features` code for full request/response DTO shapes.)

## Notes & next steps

- Consider adding an Outbox pattern if you need guaranteed event delivery to external systems.
- Unit tests and integration tests would increase confidence — service and domain logic are good candidates for unit tests.
- You can centralize mapping between domain entities and DTOs (AutoMapper or explicit mappers).

If you want, I can:
- Add README badges and usage examples (curl) for each endpoint.
- Add a `docker-compose` for Postgres and run instructions.
- Add unit tests for `OrderService` and event handlers.

---
Generated by GitHub Copilot (assistant).