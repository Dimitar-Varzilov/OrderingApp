using Microsoft.EntityFrameworkCore;
using OrderingAPI.Domain.Entities;

namespace OrderingAPI.Data
{
	public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
	{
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
	}
}
