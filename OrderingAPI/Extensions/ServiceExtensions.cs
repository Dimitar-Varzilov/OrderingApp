using Microsoft.EntityFrameworkCore;
using OrderingAPI.Application.Handlers;
using OrderingAPI.Data;
using OrderingAPI.Domain.Events;
using OrderingAPI.Domain.Options;
using OrderingAPI.Infrastructure;
using OrderingAPI.Services;

namespace OrderingAPI.Extensions
{
	public static class ServiceExtensions
	{
		public static IServiceCollection ConfigureServices(this IServiceCollection services, IConfiguration configuration)
		{
			// Register dispatcher and handlers
			services.AddScoped<IDomainEventDispatcher, DomainEventDispatcher>();
			// domain event handlers
			services.AddScoped<IDomainEventHandler<OrderItemAdded>, OrderItemAddedHandler>();
			services.AddScoped<IDomainEventHandler<OrderCreated>, OrderCreatedHandler>();

			// Add DbContext with PostgreSQL
			services.AddDbContext<AppDbContext>(options =>
				options.UseNpgsql(configuration.GetConnectionString("DefaultConnection")));

			services.Configure<CurrencyServiceOptions>(configuration.GetSection("CurrencyOptions"));

			services.AddScoped<ICurrencyService, CurrencyService>();
			services.AddScoped<IOrderService, OrderService>();
			services.AddScoped<ICatalogService, CatalogService>();

			return services;
		}
	}
}