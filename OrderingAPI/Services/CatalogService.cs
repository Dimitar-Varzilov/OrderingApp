using Microsoft.EntityFrameworkCore;
using OrderingAPI.Data;
using OrderingAPI.Domain.Entities;
using OrderingAPI.Domain.Enums;
using OrderingAPI.Extensions;
using OrderingAPI.Features.Catalog.Get;
using OrderingAPI.Features.Common;

namespace OrderingAPI.Services
{
	public class CatalogService(AppDbContext db) : ICatalogService
	{
		public async Task<PagedResponse<GetCatalogItemResponse>> GetPagedAsync(int page, int pageSize, string? sortBy, bool sortDesc, string? filter, CancellationToken ct = default)
		{
			var query = db.CatalogItems.AsNoTracking().AsQueryable();

			if (!string.IsNullOrWhiteSpace(filter))
			{
				var f = filter.ToLower();
				query = query.Where(ci => ci.Name.Contains(f, StringComparison.CurrentCultureIgnoreCase));
			}

			var total = await query.CountAsync(ct);
            if (!string.IsNullOrWhiteSpace(sortBy))
            {
                query = query.ApplySort(sortBy, !sortDesc);
            }

			var p = Math.Max(page, 1);
			var ps = Math.Clamp(pageSize, 1, 100);

			var items = await query.Skip((p - 1) * ps).Take(ps)
				.Select(ci => new GetCatalogItemResponse(ci.Id, ci.Name, ci.Price, ci.PriceMode))
				.ToListAsync(ct);

			return new PagedResponse<GetCatalogItemResponse>(p, ps, total, items);
		}

		public async Task<int> GetCountAsync(CancellationToken ct = default)
		{
			return await db.CatalogItems.AsNoTracking().CountAsync(ct);
		}

		public async Task<CatalogItem> CreateAsync(string name, decimal price, PriceMode priceMode, CancellationToken ct = default)
		{
			var newItem = new CatalogItem(0, name, price, priceMode);
			await db.CatalogItems.AddAsync(newItem, ct);
			await db.SaveChangesAsync(ct);
			return newItem;
		}
	}
}
