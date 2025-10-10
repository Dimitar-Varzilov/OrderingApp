using OrderingAPI.Domain.Entities;
using OrderingAPI.Features.Catalog.Get;
using OrderingAPI.Features.Common;

namespace OrderingAPI.Services
{
	public interface ICatalogService
	{
		Task<PagedResponse<GetCatalogItemResponse>> GetPagedAsync(int page, int pageSize, string? sortBy, bool sortDesc, string? filter, CancellationToken ct = default);
		Task<int> GetCountAsync(CancellationToken ct = default);
		Task<CatalogItem> CreateAsync(string name, decimal price, Domain.Enums.PriceMode priceMode, CancellationToken ct = default);
	}
}
