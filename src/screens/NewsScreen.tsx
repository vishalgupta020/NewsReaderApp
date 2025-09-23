import React, { useEffect, useState } from "react";
import { View, FlatList, ActivityIndicator, RefreshControl, Text } from "react-native";
import NewsService from "../services/NewsService";
import NewsItem from "../components/NewsItem";
import { Article } from "../api/NewsApi";
import { SafeAreaProvider } from "react-native-safe-area-context";

const NewsScreen: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [hasMore, setHasMore] = useState(true);

  const loadNews = async (pageNum: number, refresh = false) => {
    if (loading) return;
    setLoading(true);
    setError("");
    try {
      const newArticles = await NewsService.getNews(pageNum);
      if (!newArticles || newArticles.length === 0) {
        setHasMore(false);
      } else {
        setArticles(refresh ? newArticles : [...articles, ...newArticles]);
        setPage(pageNum);
      }
    } catch (err: any) {
      setError(err.message);
      setHasMore(false);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    console.log("useEffect");
    loadNews(1, true);
  }, []);

  const handleRefresh = () => {
    console.log("handleRefresh");
    setRefreshing(true);
    setHasMore(true);
    loadNews(1, true);
  };

  const handleLoadMore = () => {
    console.log("handleLoadMore: " + loading);
    if (!loading && hasMore) {
      loadNews(page + 1);
    }
  };

  return (
    <SafeAreaProvider>
      <View style={{ flex: 1 }}>
        {error ? <Text style={{ color: "red", textAlign: "center" }}>{error}</Text> : null}
        <FlatList
          data={articles}
          renderItem={({ item }) => <NewsItem article={item} />}
          keyExtractor={(item, index) => index.toString()}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />}
          ListFooterComponent={loading ? <ActivityIndicator style={{ margin: 10 }} /> : null}
        />
      </View>
    </SafeAreaProvider>
  );
};

export default NewsScreen;
