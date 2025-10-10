using FastEndpoints;
using Microsoft.EntityFrameworkCore;
using OrderingAPI.Data;

namespace OrderingAPI.Features.Orders.Get
{
    public class GetOrdersCountEndpoint(AppDbContext context) : EndpointWithoutRequest<int>
    {
        public override void Configure()
        {
            Get("/api/orders/count");
            AllowAnonymous();
        }

        public override async Task HandleAsync(CancellationToken ct)
        {
            var count = await context.Orders.AsNoTracking().CountAsync(ct);
            await Send.OkAsync(count, cancellation: ct);
        }
    }
}
