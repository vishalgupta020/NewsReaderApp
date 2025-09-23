import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Article } from "../api/NewsApi";

interface Props {
  article: Article;
}

const NewsItem: React.FC<Props> = ({ article }) => {
  const imageSource =
    article.urlToImage
      ? { uri: article.urlToImage }
      : require("../assets/images/default.png");

  return (
    <TouchableOpacity style={styles.container}>
      <Image source={imageSource} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{article.title}</Text>
        <Text style={styles.description}>{article.description}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: "row", padding: 10, borderBottomWidth: 1, borderColor: "#ffffff" },
  image: { width: 80, height: 100, borderRadius: 8, marginRight: 10 },
  textContainer: { flex: 1 },
  title: { fontSize: 16, fontWeight: "bold" },
  description: { fontSize: 12, color: "gray" },
});

export default NewsItem;
