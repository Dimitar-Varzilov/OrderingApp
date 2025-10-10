using OrderingAPI.Domain.Events;

namespace OrderingAPI.Application.Handlers
{
	public class OrderCreatedHandler(ILogger<OrderCreatedHandler> logger) : IDomainEventHandler<OrderCreated>
	{
		public Task Handle(OrderCreated @event, CancellationToken ct = default)
		{
			logger.LogInformation("OrderCreated: OrderId={OrderId}, Currency={Currency}", @event.OrderId, @event.Currency);
			return Task.CompletedTask;
		}
	}
}
