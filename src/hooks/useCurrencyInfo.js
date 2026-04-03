import { useEffect, useState } from "react";

export function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(
          `https://open.er-api.com/v6/latest/${currency.toUpperCase()}`
        );
        if (!res.ok) throw new Error("Failed to fetch currency data");
        const json = await res.json();
        setData(json.rates); // ✅ dictionary of rates
      } catch (err) {
        console.error("Currency API error:", err);
        setData({});
      }
    }
    fetchData();
  }, [currency]);

  return data;
}
