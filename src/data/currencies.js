import pricesData from '../../prices.json';

// Process the prices.json data and create a map of latest prices
const createPriceMap = () => {
  const priceMap = {};
  
  pricesData.forEach(item => {
    const { currency, price, date } = item;
    
    // Keep the latest price for each currency (assuming data is sorted by date)
    if (!priceMap[currency] || new Date(date) > new Date(priceMap[currency].date)) {
      priceMap[currency] = { price, date };
    }
  });
  
  return priceMap;
};

const priceMap = createPriceMap();

// Define currency metadata and get prices from prices.json
export const currencies = [
  { symbol: "USD", name: "US Dollar", price: priceMap.USD?.price || 1, icon: "USD.svg" },
  { symbol: "ETH", name: "Ethereum", price: priceMap.ETH?.price || 1645.93, icon: "ETH.svg" },
  { symbol: "WBTC", name: "Wrapped Bitcoin", price: priceMap.WBTC?.price || 26000, icon: "WBTC.svg" },
  { symbol: "USDC", name: "USD Coin", price: priceMap.USDC?.price || 1, icon: "USDC.svg" },
  { symbol: "USDT", name: "Tether", price: priceMap.USDT?.price || 1, icon: "USDT.svg" },
  { symbol: "ATOM", name: "Cosmos", price: priceMap.ATOM?.price || 7.19, icon: "ATOM.svg" },
  { symbol: "OSMO", name: "Osmosis", price: priceMap.OSMO?.price || 0.38, icon: "OSMO.svg" },
  { symbol: "LUNA", name: "Terra Luna", price: priceMap.LUNA?.price || 0.41, icon: "LUNA.svg" },
  { symbol: "BLUR", name: "Blur", price: priceMap.BLUR?.price || 0.21, icon: "BLUR.svg" },
  { symbol: "GMX", name: "GMX", price: priceMap.GMX?.price || 36.35, icon: "GMX.svg" },
  { symbol: "EVMOS", name: "Evmos", price: priceMap.EVMOS?.price || 0.06, icon: "EVMOS.svg" },
  { symbol: "IBCX", name: "IBCX", price: priceMap.IBCX?.price || 41.27, icon: "IBCX.svg" },
  { symbol: "IRIS", name: "IRISnet", price: priceMap.IRIS?.price || 0.018, icon: "IRIS.svg" },
  { symbol: "KUJI", name: "Kujira", price: priceMap.KUJI?.price || 0.675, icon: "KUJI.svg" },
  { symbol: "SWTH", name: "Switcheo", price: priceMap.SWTH?.price || 0.004, icon: "SWTH.svg" },
  { symbol: "ZIL", name: "Zilliqa", price: priceMap.ZIL?.price || 0.017, icon: "ZIL.svg" },
  { symbol: "OKB", name: "OKB", price: priceMap.OKB?.price || 42.98, icon: "OKB.svg" },
  { symbol: "OKT", name: "OKExChain", price: priceMap.OKT?.price || 13.56, icon: "OKT.svg" }
].filter(currency => currency.price !== undefined); // Only include currencies with valid prices

export const getIconPath = (symbol) => `/tokens/${symbol}.svg`;

// Export the price map for potential use in other components
export { priceMap };