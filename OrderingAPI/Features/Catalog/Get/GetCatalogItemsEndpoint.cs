using FastEndpoints;
using OrderingAPI.Data;
using Microsoft.EntityFrameworkCore;

namespace OrderingAPI.Features.Catalog.Get
{
    public class GetCatalogItemsEndpoint(AppDbContext context) : EndpointWithoutRequest<List<GetCatalogItemResponse>>
    {
        public override void Configure()
        {
            Get("/api/catalog");
            AllowAnonymous();
        }

        public override async Task HandleAsync(CancellationToken ct)
        {
            var items = await context.CatalogItems
                .AsNoTracking()
                .Select(ci => new GetCatalogItemResponse(ci.Id, ci.Name, ci.Price, ci.PriceMode))
                .ToListAsync(ct);

            await Send.OkAsync(items, cancellation: ct);
        }
    }
}
