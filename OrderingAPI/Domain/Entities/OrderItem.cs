namespace OrderingAPI.Domain.Entities
{
	public record OrderItem(int Id, int OrderId, int CatalogItemId, decimal Quantity, decimal Price, string Currency)
	{
		public Order? Order { get; init; }
		public CatalogItem? CatalogItem { get; init; }
	}
}
