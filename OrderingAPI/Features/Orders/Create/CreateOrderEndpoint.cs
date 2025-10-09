using FastEndpoints;
using OrderingAPI.Data;

namespace OrderingAPI.Features.Orders.Create
{
	public class CreateOrderEndpoint(AppDbContext context) : Endpoint<CreateOrderRequest, CreateOrderResponse>
	{
		public override void Configure()
		{
			Post("/api/orders");
			AllowAnonymous();
		}

		public override async Task HandleAsync(CreateOrderRequest req, CancellationToken ct)
		{
			var newOrder = new Domain.Entities.Order(0, req.Currency);

			context.Orders.Add(newOrder);
			await context.SaveChangesAsync(ct);

			await Send.OkAsync(new CreateOrderResponse(newOrder.Id, newOrder.Currency), cancellation: ct);
		}
	}
}
