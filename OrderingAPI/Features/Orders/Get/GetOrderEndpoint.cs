using FastEndpoints;
using OrderingAPI.Services;

namespace OrderingAPI.Features.Orders.Get
{
	public class GetOrderEndpoint(IOrderService orderService) : Endpoint<GetOrderRequest, GetOrderResponse>
	{
		public override void Configure()
		{
			Get("/api/orders/{OrderId}");
			AllowAnonymous();
		}

		public override async Task HandleAsync(GetOrderRequest req, CancellationToken ct)
		{
			var order = await orderService.GetByIdAsync(req.OrderId, ct);

			if (order == null)
			{
				await Send.NotFoundAsync(cancellation: ct);
				return;
			}

			var response = GetOrderResponseExtensions.FromOrder(order);

			await Send.OkAsync(response, cancellation: ct);
		}
	}
}
