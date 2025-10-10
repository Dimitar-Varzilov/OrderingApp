using OrderingAPI.Domain.DTOs;

namespace OrderingAPI.Features.Catalog.Get
{
    public record GetCatalogItemsQuery(int Page = 1, int PageSize = 10, string? SortBy = null, bool SortDesc = false, string? Filter = null);
}
