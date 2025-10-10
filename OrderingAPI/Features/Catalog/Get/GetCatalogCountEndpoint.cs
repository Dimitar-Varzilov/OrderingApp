using FastEndpoints;
using OrderingAPI.Services;

namespace OrderingAPI.Features.Catalog.Get
{
	public class GetCatalogCountEndpoint(ICatalogService catalogService) : EndpointWithoutRequest<int>
	{
		public override void Configure()
		{
			Get("/api/catalog/count");
			AllowAnonymous();
		}

		public override async Task HandleAsync(CancellationToken ct)
		{
			var count = await catalogService.GetCountAsync(ct);
			await Send.OkAsync(count, cancellation: ct);
		}
	}
}
