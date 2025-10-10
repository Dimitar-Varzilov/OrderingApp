namespace OrderingAPI.Features.Orders.Get
{
	public record GetOrdersQuery
	(
		int Page = 1,
		int PageSize = 10,
		string? SortBy = null,
		bool SortDesc = false,
		string? Filter = null
	);
}
