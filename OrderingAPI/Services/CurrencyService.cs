namespace OrderingAPI.Services
{
	/// <summary>
	/// A mock service to simulate fetching exchange rates.
	/// In a real application, this would call an external API.
	/// </summary>
	public class CurrencyService : ICurrencyService
	{
		// Base currency is USD
		private readonly Dictionary<string, decimal> _exchangeRates = new()
		{
			{ "USD", 1.00m },
			{ "EUR", 0.92m },
			{ "GBP", 0.79m },
			{ "JPY", 157.65m }
		};

		public decimal GetExchangeRate(string toCurrency)
		{
			return _exchangeRates.GetValueOrDefault(toCurrency.ToUpper(), 1.0m);
		}
	}
}
