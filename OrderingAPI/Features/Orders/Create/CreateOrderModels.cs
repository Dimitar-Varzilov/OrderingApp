namespace OrderingAPI.Features.Orders.Create
{
	public record CreateOrderRequest(string Currency, IDictionary<int, int> CatalogItemsQuantities);

	public record CreateOrderResponse(int Id, string Currency);
}
