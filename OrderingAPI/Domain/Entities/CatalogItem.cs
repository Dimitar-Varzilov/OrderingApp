using OrderingAPI.Domain.Enums;

namespace OrderingAPI.Domain.Entities
{
	public record CatalogItem(int Id, string Name, decimal Price, PriceMode PriceMode);
}
