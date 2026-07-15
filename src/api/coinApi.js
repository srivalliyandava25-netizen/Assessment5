export async function getTopCoins() {
  const response = await fetch(
    'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false'
  )

  if (!response.ok) {
    throw new Error('Failed to load top coins')
  }

  return response.json()
}

export async function getCoinDetails(id) {
  const response = await fetch(
    `https://api.coingecko.com/api/v3/coins/${id}?localization=false&market_data=true`
  )

  if (!response.ok) {
    throw new Error('Failed to load coin details')
  }

  return response.json()
}
