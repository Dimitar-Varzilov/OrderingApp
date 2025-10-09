namespace OrderingAPI.Features.Orders.AddItem
{
	public record AddItemToOrderRequest(int OrderId, int CatalogItemId, decimal Quantity, decimal ExchangeRate);

	public record AddItemToOrderResponse(int OrderItemId);
}
