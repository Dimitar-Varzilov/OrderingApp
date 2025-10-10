namespace OrderingAPI.Domain.Events
{
	public record OrderCreated(int OrderId, string Currency) : IDomainEvent
	{
		public DateTimeOffset OccurredAt { get; init; } = DateTimeOffset.UtcNow;
	}
}
