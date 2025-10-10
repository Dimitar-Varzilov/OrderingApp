using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using OrderingAPI.Data;
using OrderingAPI.Domain.Entities;
using OrderingAPI.Domain.Events;
using OrderingAPI.Domain.Options;
using OrderingAPI.Extensions;
using OrderingAPI.Features.Common;
using OrderingAPI.Features.Orders.Get;

namespace OrderingAPI.Services
{

	/// <summary>
	/// Handles the business logic for creating and managing orders.
	/// </summary>
	public class OrderService(IOptions<CurrencyServiceOptions> currencyOptions, AppDbContext appDbContext) : IOrderService
	{
		private readonly CurrencyService _currencyService = new();

		/// <summary>
		/// Adds an item to an order, converting the price to the order's currency.
		/// </summary>
		/// <param name="orderId">The order to modify.</param>
		/// <param name="catalogItemId">The catalog item to add.</param>
		/// <param name="quantity">The quantity of the item.</param>
		public async Task<Order> AddItemToOrder(int orderId, int catalogItemId, decimal quantity)
		{
			if (quantity <= 0)
			{
				throw new ArgumentException("Quantity must be positive.", nameof(quantity));
			}
			// Retrieve the order from the database
			var order = await appDbContext.Orders
				.Include(o => o.OrderItems)
				.FirstOrDefaultAsync(o => o.Id == orderId) ?? throw new ArgumentException("Order not found.", nameof(orderId));

			// Retrieve the catalog item from the database
			var catalogItem = await appDbContext.CatalogItems.FirstOrDefaultAsync(ci => ci.Id == catalogItemId) ?? throw new ArgumentException("Catalog item not found.", nameof(catalogItemId));

			// Get the exchange rate for the order's currency
			decimal exchangeRate = _currencyService.GetExchangeRate(order.Currency);

			// Convert the base price from the catalog to the order's currency
			decimal priceInOrderCurrency = catalogItem.Price * exchangeRate;

			var orderItem = new OrderItem(
				0,
				order.Id,
				catalogItem.Id,
				quantity,
				priceInOrderCurrency,
				order.Currency
			)
			{ Order = order, CatalogItem = catalogItem };

			await appDbContext.OrderItems.AddAsync(orderItem);

			// raise domain event on the aggregate before saving so AppDbContext dispatches after commit
			order.AddDomainEvent(new OrderItemAdded(order.Id, catalogItem.Id, quantity, priceInOrderCurrency, order.Currency));

			await appDbContext.SaveChangesAsync();

			// reload order with items
			var reloaded = await GetByIdAsync(orderId);
			return reloaded!;
		}

		/// <summary>
		/// Removes an item from the order.
		/// </summary>
		/// <param name="orderId">The order to modify.</param>
		/// <param name="orderItemId">The ID of the item to remove.</param>
		public async Task<Order> RemoveItemFromOrder(int orderId, int orderItemId)
		{
			var itemToRemove = await appDbContext.OrderItems
				.Include(oi => oi.Order).ThenInclude(o => o.OrderItems)
				.Where(oi => oi.Id == orderItemId && oi.OrderId == orderId)
				.FirstOrDefaultAsync() ?? throw new ArgumentException("Order item not found.", nameof(orderItemId));
			var order = itemToRemove.Order;

			appDbContext.OrderItems.Remove(itemToRemove);
			await appDbContext.SaveChangesAsync();

			var reloaded = await GetByIdAsync(orderId);
			return reloaded!;

		}

		/// <summary>
		/// Recalculates Subtotal, VAT, and Total for the entire order.
		/// This is the single source of truth for order calculations.
		/// </summary>
		/// <param name="order">The order to calculate.</param>
		public Order CalculateTotals(Order order)
		{
			var subTotal = order.OrderItems.Sum(oi => oi.Price * oi.Quantity);
			var vatamo = Math.Round(subTotal * currencyOptions.Value.VAT, 2);
			return order with
			{
				Subtotal = subTotal,
				VatAmount = vatamo,
				Total = Math.Round(subTotal + vatamo, 2)
			};
		}

		public async Task<Order?> GetByIdAsync(int orderId, CancellationToken ct = default)
		{
			return await appDbContext.Orders
				.Include(o => o.OrderItems)
				.ThenInclude(oi => oi.CatalogItem)
				.AsNoTracking()
				.FirstOrDefaultAsync(o => o.Id == orderId, ct);
		}

		public async Task<PagedResponse<GetOrderResponse>> GetPagedOrdersAsync(int page, int pageSize, string? sortBy, bool sortDesc, string? filter, CancellationToken ct = default)
		{
			var query = appDbContext.Orders
				.Include(o => o.OrderItems)
				.ThenInclude(oi => oi.CatalogItem)
				.AsNoTracking()
				.AsQueryable();

			if (!string.IsNullOrWhiteSpace(filter))
			{
				query = query.Where(o => o.OrderItems.Any(oi => oi.CatalogItem.Name.Contains(filter, StringComparison.CurrentCultureIgnoreCase)));
			}

			var total = await query.LongCountAsync(ct);

			if (!string.IsNullOrWhiteSpace(sortBy))
			{
				query = query.ApplySort(sortBy, !sortDesc);
			}

			var p = Math.Max(page, 1);
			var ps = Math.Clamp(pageSize, 1, 100);

			var items = await query.Skip((p - 1) * ps).Take(ps).ToListAsync(ct);

			var responses = items.Select(GetOrderResponseExtensions.FromOrder).ToList();

			return new PagedResponse<GetOrderResponse>(p, ps, total, responses);
		}

		public async Task<int> GetCountAsync(CancellationToken ct = default)
		{
			return await appDbContext.Orders.AsNoTracking().CountAsync(ct);
		}

		public async Task<Order> CreateOrder(string currency, IDictionary<int, int> catalogItemQuantities)
		{
			// create order and persist so it has an Id
			var order = new Order(0, currency, 0m, 0m, 0m);
			await appDbContext.Orders.AddAsync(order);
			await appDbContext.SaveChangesAsync();

			if (catalogItemQuantities != null)
			{
				foreach (var kvp in catalogItemQuantities)
				{
					var catalogItemId = kvp.Key;
					var quantity = kvp.Value;
					var catalogItem = await appDbContext.CatalogItems.FindAsync(catalogItemId);
					if (catalogItem != null)
					{
						var orderItem = new OrderItem(0, order.Id, catalogItem.Id, quantity, catalogItem.Price, order.Currency) { Order = order, CatalogItem = catalogItem };
						await appDbContext.OrderItems.AddAsync(orderItem);
					}
				}

				await appDbContext.SaveChangesAsync();
			}

			// raise OrderCreated domain event after the order has an Id and items saved
			order.AddDomainEvent(new Domain.Events.OrderCreated(order.Id, order.Currency));
			await appDbContext.SaveChangesAsync();

			var reloaded = await GetByIdAsync(order.Id);
			return reloaded!;
		}
	}
}
