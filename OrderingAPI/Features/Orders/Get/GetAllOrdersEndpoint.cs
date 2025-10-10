using FastEndpoints;
using Microsoft.EntityFrameworkCore;
using OrderingAPI.Data;

namespace OrderingAPI.Features.Orders.Get
{
    public class GetAllOrdersEndpoint(AppDbContext context) : EndpointWithoutRequest<List<GetOrderResponse>>
    {
        public override void Configure()
        {
            Get("/api/orders");
            AllowAnonymous();
        }

        public override async Task HandleAsync(CancellationToken ct)
        {
            var orders = await context.Orders
                .Include(o => o.OrderItems)
                .ThenInclude(oi => oi.CatalogItem)
                .AsNoTracking()
                .ToListAsync(ct);

            var responses = orders.Select(order =>
            {
                // Assuming VAT is 20%
                var vat = order.Subtotal * 0.20m;

                var items = order.OrderItems
                    .Select(oi => new OrderItemResponse(oi.Id, oi.CatalogItem?.Name ?? string.Empty, oi.Quantity, oi.Price))
                    .ToList();

                var response = new GetOrderResponse(order.Id, order.Currency, order.Subtotal, vat, order.Total + (vat - order.VatAmount), items);
                return response;
            }).ToList();

            await Send.OkAsync(responses, cancellation: ct);
        }
    }
}
