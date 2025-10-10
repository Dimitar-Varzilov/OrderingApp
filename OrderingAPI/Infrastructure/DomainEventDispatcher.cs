using OrderingAPI.Domain.Events;

namespace OrderingAPI.Infrastructure
{
	public class DomainEventDispatcher(IServiceProvider provider) : IDomainEventDispatcher
	{
		private readonly IServiceProvider _provider = provider ?? throw new ArgumentNullException(nameof(provider));

		public async Task DispatchAsync(IDomainEvent @event, CancellationToken ct = default)
		{
			var handlerType = typeof(IDomainEventHandler<>).MakeGenericType(@event.GetType());
			var enumerableType = typeof(IEnumerable<>).MakeGenericType(handlerType);

			var handlersObj = _provider.GetService(enumerableType);
			if (handlersObj is not System.Collections.IEnumerable handlers) return;

			foreach (var handler in handlers)
			{
				await ((dynamic)handler).Handle((dynamic)@event, ct);
			}
		}

		public async Task DispatchManyAsync(IEnumerable<IDomainEvent> events, CancellationToken ct = default)
		{
			foreach (var e in events) await DispatchAsync(e, ct);
		}
	}
}
