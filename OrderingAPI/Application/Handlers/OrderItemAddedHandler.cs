using OrderingAPI.Domain.Events;

namespace OrderingAPI.Application.Handlers
{
	public class OrderItemAddedHandler(ILogger<OrderItemAddedHandler> logger) : IDomainEventHandler<OrderItemAdded>
	{
		public Task Handle(OrderItemAdded @event, CancellationToken ct = default)
		{
			logger.LogInformation("OrderItemAdded: OrderId={OrderId}, CatalogItemId={CatalogItemId}, Quantity={Quantity}, UnitPrice={UnitPrice}",
				@event.OrderId, @event.CatalogItemId, @event.Quantity, @event.UnitPrice);

			// add additional side effects here (publish integration event, send email, etc.)

			return Task.CompletedTask;
		}
	}
}
