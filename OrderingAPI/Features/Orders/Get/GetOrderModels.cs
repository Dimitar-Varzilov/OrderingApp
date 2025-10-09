namespace OrderingAPI.Features.Orders.Get
{
	public record GetOrderRequest(int OrderId);

	public record GetOrderResponse(int Id, string Currency, decimal Subtotal, decimal VatAmount, decimal Total, List<OrderItemResponse> OrderItems);

	public record OrderItemResponse(int Id, string Name, decimal Quantity, decimal Price);
}
