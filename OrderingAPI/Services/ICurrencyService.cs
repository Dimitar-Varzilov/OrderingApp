namespace OrderingAPI.Services
{
	public interface ICurrencyService
	{
		decimal GetExchangeRate(string toCurrency);
	}
}