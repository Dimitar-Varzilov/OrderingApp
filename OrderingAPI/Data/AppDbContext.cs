using Microsoft.EntityFrameworkCore;
using OrderingAPI.Domain.Entities;
using OrderingAPI.Domain.Events;

namespace OrderingAPI.Data
{
	public class AppDbContext(DbContextOptions<AppDbContext> options, IDomainEventDispatcher dispatcher) : DbContext(options)
	{
		private readonly IDomainEventDispatcher? _dispatcher = dispatcher;

		public required DbSet<CatalogItem> CatalogItems { get; set; }
		public required DbSet<Order> Orders { get; set; }
		public required DbSet<OrderItem> OrderItems { get; set; }

		protected override void OnModelCreating(ModelBuilder modelBuilder)
		{
			modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);
			base.OnModelCreating(modelBuilder);

			modelBuilder.Entity<OrderItem>()
				.HasOne(oi => oi.CatalogItem);
		}

		public override async Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
		{
			var result = await base.SaveChangesAsync(cancellationToken);

			if (_dispatcher != null)
			{
				var entitiesWithEvents = ChangeTracker.Entries()
					.Select(e => e.Entity)
					.OfType<IHasDomainEvents>()
					.Where(e => e.DomainEvents.Count != 0)
					.ToList();

				var events = entitiesWithEvents.SelectMany(e => e.DomainEvents);

				if (events.Any())
				{
					await _dispatcher.DispatchManyAsync(events, cancellationToken);

					// clear events
					entitiesWithEvents.ForEach(e => e.ClearDomainEvents());
				}
			}

			return result;
		}
	}
}
