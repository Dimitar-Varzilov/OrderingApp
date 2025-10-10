using FastEndpoints;
using OrderingAPI.Features.Common;
using OrderingAPI.Services;

namespace OrderingAPI.Features.Orders.Get
{
	public class GetAllOrdersEndpoint(IOrderService orderService) : Endpoint<GetOrdersQuery, PagedResponse<GetOrderResponse>>
	{
		public override void Configure()
		{
			Get("/api/orders");
			AllowAnonymous();
		}

		public override async Task HandleAsync(GetOrdersQuery req, CancellationToken ct)
		{
			var paged = await orderService.GetPagedOrdersAsync(req.Page, req.PageSize, req.SortBy, req.SortDesc, req.Filter, ct);

			await Send.OkAsync(paged, cancellation: ct);
		}
	}
}
