import AsyncStorage from "@react-native-async-storage/async-storage";
import { Article } from "../api/NewsApi";

const STORAGE_KEY = "cached_news";

export default class NewsStorage {
  static async saveArticles(articles: Article[]) {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
    } catch (e) {
      console.log("Error saving articles:", e);
    }
  }

  static async loadArticles(): Promise<Article[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.log("Error loading saved articles:", e);
      return [];
    }
  }
}
