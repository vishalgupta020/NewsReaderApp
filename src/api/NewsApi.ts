export interface Article {
  title: string;
  description: string;
  url: string;
  urlToImage: string | null;
}

export default class NewsApi {
  private static BASE_URL = "https://newsapi.org/v2/top-headlines";
  private static API_KEY = "a9170d066636457f94fd6df3f23cdd21";

  static async fetchNews(page: number, pageSize: number = 10): Promise<Article[]> {
    const url = `${this.BASE_URL}?country=us&page=${page}&pageSize=${pageSize}&apiKey=${this.API_KEY}`;

    const response = await fetch(url);
    const body = await response.text();
    console.log("HTTP Status:", response.status, "Body:", body);
    if (!response.ok) throw new Error("Failed to fetch news");

    const data = await response.json();
    return data.articles || [];
  }
}
