import { useQuery } from "@tanstack/react-query";
import { NavLink } from "react-router-dom";
import { getTopCoins } from "../api/coinApi";

function Dashboard() {
  const {
    data: coins,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["coins"],
    queryFn: getTopCoins,
  });

  if (isLoading) return <div>Loading top cryptocurrencies...</div>;
  if (isError) return <div>Unable to load crypto data.</div>;

  return (
    <div>
      <div className="dashboard-header">
        <div>
          <h1>Top Cryptocurrencies</h1>
          <p>Live prices for the top coins by market cap.</p>
        </div>
      </div>

      <ul className="coin-grid">
        {coins.map((coin) => {
          const priceChange = coin.price_change_percentage_24h;
          const changeClass =
            priceChange >= 0 ? "coin-change positive" : "coin-change negative";

          return (
            <li key={coin.id}>
              <NavLink to={`/coin/${coin.id}`} className="coin-card">
                <div className="coin-card-top">
                  <img src={coin.image} alt={`${coin.name} logo`} />
                  <div>
                    <div className="coin-title">{coin.name}</div>
                    <div className="coin-symbol">
                      {coin.symbol.toUpperCase()}
                    </div>
                  </div>
                </div>
                <div className="coin-price">
                  ${coin.current_price.toLocaleString()}
                </div>
                <div className={changeClass}>{priceChange?.toFixed(2)}%</div>
              </NavLink>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Dashboard;
