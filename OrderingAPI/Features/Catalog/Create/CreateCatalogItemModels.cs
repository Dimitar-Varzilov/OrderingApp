using OrderingAPI.Domain.Enums;

namespace OrderingAPI.Features.Catalog.Create
{
	public record CreateCatalogItemRequest(string Name, decimal Price, PriceMode PriceMode);

	public record CreateCatalogItemResponse(int Id, string Name, decimal Price, PriceMode PriceMode);
}
