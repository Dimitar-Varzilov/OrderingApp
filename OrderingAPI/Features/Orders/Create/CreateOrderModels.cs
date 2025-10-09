namespace OrderingAPI.Features.Orders.Create
{
	public record CreateOrderRequest(string Currency);

	public record CreateOrderResponse(int Id, string Currency);
}
