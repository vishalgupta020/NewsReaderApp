import NewsApi, { Article } from "../api/NewsApi";
import NewsStorage from "../storage/NewsStorage";

export default class NewsService {
  static async getNews(page: number): Promise<Article[]> {
    try {
      const articles = await NewsApi.fetchNews(page);
      if (page === 1) {
        await NewsStorage.saveArticles(articles);
      }
      return articles;
    } catch (error) {
      console.log("API fetch failed, loading saved items...");
      if (page === 1) {
        return await NewsStorage.loadArticles();
      }
      throw error;
    }
  }
}
