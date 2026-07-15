import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getCoinDetails } from "../api/coinApi";

function CoinDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    data: coin,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["coin", id],
    queryFn: () => getCoinDetails(id),
    enabled: Boolean(id),
  });

  if (isLoading) return <div>Loading coin details...</div>;
  if (isError) return <div>Unable to load coin details.</div>;

  return (
    <div className="coin-details">
      <button className='btn'  onClick={() => navigate("/")}>Back to Dashboard</button>
      <div className="coin-header">
        <img src={coin.image?.large} alt={`${coin.name} logo`} />
        <div>
          <h1>{coin.name}</h1>
          <p>{coin.symbol.toUpperCase()}</p>
        </div>
      </div>
      <p>
        Current price: ${coin.market_data.current_price.usd.toLocaleString()}
      </p>
      <p>Market cap: ${coin.market_data.market_cap.usd.toLocaleString()}</p>
      <p>
        24h change: {coin.market_data.price_change_percentage_24h.toFixed(2)}%
      </p>
      <p>
        {coin.description.en
          ? coin.description.en.split(". ")[0] + "."
          : "No description available."}
      </p>
    </div>
  );
}

export default CoinDetails;
