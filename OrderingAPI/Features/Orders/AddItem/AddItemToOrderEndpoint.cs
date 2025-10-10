using FastEndpoints;
using OrderingAPI.Services;

namespace OrderingAPI.Features.Orders.AddItem
{
	public class AddItemToOrderEndpoint(IOrderService orderService) : Endpoint<AddItemToOrderRequest, AddItemToOrderResponse>
	{
		public override void Configure()
		{
			Post("/api/orders/add-item");
			AllowAnonymous();
		}

		public override async Task HandleAsync(AddItemToOrderRequest req, CancellationToken ct)
		{
			// Delegate add-item logic to the order service
			var updatedOrder = await orderService.AddItemToOrder(req.OrderId, req.CatalogItemId, req.Quantity);

			if (updatedOrder == null || updatedOrder.OrderItems == null || !updatedOrder.OrderItems.Any())
			{
				await Send.ErrorsAsync(StatusCodes.Status400BadRequest, cancellation: ct);
				return;
			}

			// Attempt to determine the newly added OrderItem id (take the highest id)
			var addedItemId = updatedOrder.OrderItems.OrderByDescending(oi => oi.Id).First().Id;

			await Send.OkAsync(new AddItemToOrderResponse(addedItemId), cancellation: ct);
		}
	}
}
