const fetchButton = document.getElementById("fetch-button");
const resultsDiv = document.getElementById("results");

const cache = new Map();
const CACHE_DURATION = 60 * 1000; // 1 minute in milliseconds
const API_URL = "https://financialmarketdata.p.rapidapi.com";

const fetchData = async () => {
  const cacheKey = API_URL;
  const cachedEntry = cache.get(cacheKey);
  const now = Date.now();

  if (cachedEntry && now - cachedEntry.timestamp < CACHE_DURATION) {
    console.log("Serving data from cache");
    return cachedEntry.data;
  }

  console.log("Making API call");
  const response = await fetch(API_URL);
  const data = await response.json();

  cache.set(cacheKey, {
    timestamp: now,
    data: data,
  });

  return data;
};

const displayData = (data) => {
  resultsDiv.textContent = JSON.stringify(data);
};

fetchButton.addEventListener("click", async () => {
  const data = await fetchData();
  displayData(data);
});