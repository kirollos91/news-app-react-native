const BASE_URL = "http://newsapi.org/v2";
const API_KEY = "apiKey=64c83d7a1d96443dbd71d0b201011102";

export const getData = async (url: string) => {
  const response = await fetch(
    `${BASE_URL}${url.startsWith("/") ? url : "/" + url}&${API_KEY}`
  );
  return await response.json();
};
