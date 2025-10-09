using FastEndpoints;
using OrderingAPI.Data;
using OrderingAPI.Domain.Entities;

namespace OrderingAPI.Features.Orders.AddItem
{
	public class AddItemToOrderEndpoint(AppDbContext context) : Endpoint<AddItemToOrderRequest, AddItemToOrderResponse>
	{
		public override void Configure()
		{
			Post("/api/orders/add-item");
			AllowAnonymous();
		}

		public override async Task HandleAsync(AddItemToOrderRequest req, CancellationToken ct)
		{
			var order = await context.Orders.FindAsync([req.OrderId], ct);
			var catalogItem = await context.CatalogItems.FindAsync([req.CatalogItemId], ct);

			if (order == null || catalogItem == null)
			{
				await Send.NotFoundAsync(cancellation: ct);
				return;
			}

			var orderItem = new OrderItem(0, req.OrderId, req.CatalogItemId, req.Quantity, catalogItem.Price * req.ExchangeRate, order.Currency)
			{
				CatalogItem = catalogItem,
				Order = order
			};

			// mutate order in EF by adding to context rather than using immutable helper
			context.OrderItems.Add(orderItem);
			await context.SaveChangesAsync(ct);

			await Send.OkAsync(new AddItemToOrderResponse(orderItem.Id), cancellation: ct);
		}
	}
}
