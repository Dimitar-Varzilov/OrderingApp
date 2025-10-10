using OrderingAPI.Domain.Enums;

namespace OrderingAPI.Features.Catalog.Get
{
    public record GetCatalogItemResponse(int Id, string Name, decimal Price, PriceMode PriceMode);
}
