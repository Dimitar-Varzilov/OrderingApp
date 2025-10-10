using FastEndpoints;
using OrderingAPI.Services;

namespace OrderingAPI.Features.Catalog.Create
{
	public class CreateCatalogItemEndpoint(ICatalogService catalogService) : Endpoint<CreateCatalogItemRequest, CreateCatalogItemResponse>
	{
		public override void Configure()
		{
			Post("/api/catalog");
			AllowAnonymous();
		}

		public override async Task HandleAsync(CreateCatalogItemRequest req, CancellationToken ct)
		{
			var newItem = await catalogService.CreateAsync(req.Name, req.Price, req.PriceMode, ct);
			await Send.OkAsync(new CreateCatalogItemResponse(newItem.Id, newItem.Name, newItem.Price, newItem.PriceMode), cancellation: ct);
		}
	}
}
