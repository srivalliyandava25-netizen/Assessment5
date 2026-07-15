import { useLoaderData } from 'react-router-dom'

function Projectloader() {
  const project = useLoaderData();

  const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd');

  if(!response.ok) {
    throw new Error('Failed to fetch project data');
  }

  return response;

  return (
    <div>
      <h2>{project.name}</h2>
      <p>{project.description}</p>
    </div>
  )
}

export default Projectloader