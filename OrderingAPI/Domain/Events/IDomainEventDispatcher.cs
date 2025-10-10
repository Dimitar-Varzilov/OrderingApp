namespace OrderingAPI.Domain.Events
{
	public interface IDomainEventDispatcher
	{
		Task DispatchAsync(IDomainEvent @event, CancellationToken ct = default);
		Task DispatchManyAsync(IEnumerable<IDomainEvent> events, CancellationToken ct = default);
	}
}
