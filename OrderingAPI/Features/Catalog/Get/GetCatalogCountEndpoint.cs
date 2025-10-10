using FastEndpoints;
using Microsoft.EntityFrameworkCore;
using OrderingAPI.Data;

namespace OrderingAPI.Features.Catalog.Get
{
    public class GetCatalogCountEndpoint(AppDbContext context) : EndpointWithoutRequest<int>
    {
        public override void Configure()
        {
            Get("/api/catalog/count");
            AllowAnonymous();
        }

        public override async Task HandleAsync(CancellationToken ct)
        {
            var count = await context.CatalogItems.AsNoTracking().CountAsync(ct);
            await Send.OkAsync(count, cancellation: ct);
        }
    }
}
