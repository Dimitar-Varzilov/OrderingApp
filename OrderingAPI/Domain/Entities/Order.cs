using OrderingAPI.Domain.Events;

namespace OrderingAPI.Domain.Entities
{
	public record Order(int Id, string Currency, decimal VatAmount, decimal Subtotal, decimal Total) : IHasDomainEvents
	{
		private readonly List<IDomainEvent> _domainEvents = [];
		public IReadOnlyCollection<IDomainEvent> DomainEvents => _domainEvents.AsReadOnly();
		public void AddDomainEvent(IDomainEvent @event)
		{
			_domainEvents.Add(@event);
		}

		public void ClearDomainEvents()
		{
			_domainEvents.Clear();
		}

		public IEnumerable<OrderItem> OrderItems { get; init; } = [];
	}
}
