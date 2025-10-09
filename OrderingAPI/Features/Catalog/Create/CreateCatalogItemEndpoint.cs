using FastEndpoints;
using OrderingAPI.Data;
using OrderingAPI.Domain.Entities;

namespace OrderingAPI.Features.Catalog.Create
{
	public class CreateCatalogItemEndpoint(AppDbContext context) : Endpoint<CreateCatalogItemRequest, CreateCatalogItemResponse>
	{
		public override void Configure()
		{
			Post("/api/catalog");
			AllowAnonymous();
		}

		public override async Task HandleAsync(CreateCatalogItemRequest req, CancellationToken ct)
		{
			// create positional record using constructor
			var newItem = new CatalogItem(0, req.Name, req.Price, req.PriceMode);

			context.CatalogItems.Add(newItem);
			await context.SaveChangesAsync(ct);

			await Send.OkAsync(new CreateCatalogItemResponse(newItem.Id, newItem.Name, newItem.Price, newItem.PriceMode), cancellation: ct);
		}
	}
}
