using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using OrderingAPI.Domain.Entities;

namespace OrderingAPI.Data.Configurations
{
	public class OrderConfiguration : IEntityTypeConfiguration<Order>
	{
		void IEntityTypeConfiguration<Order>.Configure(EntityTypeBuilder<Order> builder)
		{
			builder.HasKey(o => o.Id);

			builder.HasMany(o => o.OrderItems)
				.WithOne(oi => oi.Order)
				.HasForeignKey(oi => oi.OrderId);

			builder.Property(o => o.Subtotal)
				.HasColumnType("numeric")
				.HasDefaultValue(0m)
				.ValueGeneratedOnAddOrUpdate()
				.Metadata.SetAfterSaveBehavior(Microsoft.EntityFrameworkCore.Metadata.PropertySaveBehavior.Ignore);

			// Total is a stored generated column in DB: Subtotal + (Subtotal * VatAmount)
			builder.Property(o => o.Total)
				.HasColumnType("numeric")
				.HasComputedColumnSql("\"Subtotal\" + (\"Subtotal\" * \"VatAmount\")", stored: true);
		}
	}
}
