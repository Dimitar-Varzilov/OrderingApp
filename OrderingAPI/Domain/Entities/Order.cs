namespace OrderingAPI.Domain.Entities
{
	public record Order(int Id, string Currency)
	{
		public IEnumerable<OrderItem> OrderItems { get; init; } = [];

		public decimal Subtotal => OrderItems.Sum(oi => oi.Price * oi.Quantity);
		public decimal VatAmount { get; init; }
		public decimal Total => Subtotal + VatAmount;

		public Order AddItem(OrderItem item)
		{
			var items = new List<OrderItem>(OrderItems) { item };
			return this with { OrderItems = items };
		}

		public Order RemoveItem(int orderItemId)
		{
			var items = OrderItems.Where(oi => oi.Id != orderItemId);
			return this with { OrderItems = items };
		}
	}
}
