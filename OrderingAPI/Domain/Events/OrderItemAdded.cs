namespace OrderingAPI.Domain.Events
{
	public record OrderItemAdded(int OrderId, int CatalogItemId, decimal Quantity, decimal UnitPrice, string Currency) : IDomainEvent
	{
		public DateTimeOffset OccurredAt { get; init; } = DateTimeOffset.UtcNow;
	}
}
