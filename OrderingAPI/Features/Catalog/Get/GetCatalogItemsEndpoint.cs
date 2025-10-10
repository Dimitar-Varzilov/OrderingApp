using FastEndpoints;
using OrderingAPI.Features.Common;
using OrderingAPI.Services;

namespace OrderingAPI.Features.Catalog.Get
{
	public class GetCatalogItemsEndpoint(ICatalogService catalogService) : Endpoint<GetCatalogItemsQuery, PagedResponse<GetCatalogItemResponse>>
	{
		public override void Configure()
		{
			Get("/api/catalog");
			AllowAnonymous();
		}

        public override async Task HandleAsync(GetCatalogItemsQuery req, CancellationToken ct)
		{
			var paged = await catalogService.GetPagedAsync(req.Page, req.PageSize, req.SortBy, req.SortDesc, req.Filter, ct);
			await Send.OkAsync(paged, cancellation: ct);
		}
	}
}
