using FastEndpoints;
using OrderingAPI.Services;

namespace OrderingAPI.Features.Orders.Create
{
	public class CreateOrderEndpoint(IOrderService orderService) : Endpoint<CreateOrderRequest, CreateOrderResponse>
	{
		public override void Configure()
		{
			Post("/api/orders");
			AllowAnonymous();
		}

		public override async Task HandleAsync(CreateOrderRequest req, CancellationToken ct)
		{
			var newOrder = await orderService.CreateOrder(req.Currency, req.CatalogItemsQuantities);

			await Send.OkAsync(new CreateOrderResponse(newOrder.Id, newOrder.Currency), cancellation: ct);
		}
	}
}
