using OrderingAPI.Domain.Entities;
using OrderingAPI.Features.Common;
using OrderingAPI.Features.Orders.Get;

namespace OrderingAPI.Services
{
	public interface IOrderService
	{
		Task<Order> CreateOrder(string currency, IDictionary<int, int> catalogItemQuantities);
		Task<Order> AddItemToOrder(int orderId, int catalogItemId, decimal quantity);
		Order CalculateTotals(Order order);
		Task<Order> RemoveItemFromOrder(int orderId, int orderItemId);
		Task<Order?> GetByIdAsync(int orderId, CancellationToken ct = default);
		Task<PagedResponse<GetOrderResponse>> GetPagedOrdersAsync(int page, int pageSize, string? sortBy, bool sortDesc, string? filter, CancellationToken ct = default);
		Task<int> GetCountAsync(CancellationToken ct = default);
	}
}