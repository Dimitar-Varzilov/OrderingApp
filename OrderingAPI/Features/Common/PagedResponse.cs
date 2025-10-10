namespace OrderingAPI.Features.Common
{
	public record PagedResponse<T>(int Page, int PageSize, long TotalCount, List<T> Items);
}
