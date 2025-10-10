using FastEndpoints;
using OrderingAPI.Services;

namespace OrderingAPI.Features.Orders.Get
{
    public class GetOrdersCountEndpoint(IOrderService orderService) : EndpointWithoutRequest<int>
    {
        public override void Configure()
        {
            Get("/api/orders/count");
            AllowAnonymous();
        }

        public override async Task HandleAsync(CancellationToken ct)
        {
            var count = await orderService.GetCountAsync(ct);
            await Send.OkAsync(count, cancellation: ct);
        }
    }
}
