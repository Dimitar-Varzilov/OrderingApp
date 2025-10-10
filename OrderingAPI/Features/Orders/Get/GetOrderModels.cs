using OrderingAPI.Domain.Entities;

namespace OrderingAPI.Features.Orders.Get
{
	public record GetOrderRequest(int OrderId);

	public record GetOrderResponse(int Id, string Currency, decimal Subtotal, decimal VatAmount, decimal Total, List<OrderItemResponse> OrderItems);

	public record OrderItemResponse(int Id, string Name, decimal Quantity, decimal Price);

	public static class GetOrderResponseExtensions
	{
		public static GetOrderResponse FromOrder(Order order)
		{
			var items = order.OrderItems.Select(oi => new OrderItemResponse(oi.Id, oi.CatalogItem?.Name ?? string.Empty, oi.Quantity, oi.Price)).ToList();
			return new GetOrderResponse(order.Id, order.Currency, order.Subtotal, order.VatAmount, order.Total, items);
		}
	}
}
