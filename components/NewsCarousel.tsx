import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  Linking,
} from "react-native";

const { width } = Dimensions.get("window");

interface NewsItem {
  title: string;
  description: string;
  urlToImage: string;
  publishedAt: string;
  url: string;
}

export default function NewsCarousel() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const apiKey = "22fdc96eac7e4771b85d602f8384da59";
      const query = encodeURIComponent("ergonomia OR 'saúde do trabalho' OR 'saúde escolar'");
      const response = await fetch(
        `https://newsapi.org/v2/everything?q=${query}&language=pt&sortBy=relevancy&pageSize=5&apiKey=${apiKey}`
      );
      const data = await response.json();

      if (data.articles) {
        const filtered = data.articles.filter(
          (item: NewsItem) =>
            item.urlToImage &&
            item.title &&
            (item.title.toLowerCase().includes("saúde") ||
              item.title.toLowerCase().includes("ergonomia"))
        );
        setNews(filtered);
      }
    } catch (error) {
      console.error("Erro ao buscar notícias:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#588FB3" />
      </View>
    );
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.carousel}
      contentContainerStyle={styles.carouselContent}
    >
      {news.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          activeOpacity={0.8}
          onPress={() => Linking.openURL(item.url)}
        >
          <Image
            source={{ uri: item.urlToImage || "https://via.placeholder.com/400x200" }}
            style={styles.image}
          />
          <View style={styles.overlay}>
            <Text style={styles.date}>{formatDate(item.publishedAt)}</Text>
            <Text style={styles.title} numberOfLines={2}>
              {item.title}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  carousel: {
    marginBottom: 20,
  },
  carouselContent: {
    paddingHorizontal: 30,
    gap: 2,
  },
  card: {
    width: 310,
    height: 210,
    borderRadius: 25,
    overflow: "hidden",
    marginRight: 15,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  overlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 15,
  },
  date: {
    fontSize: 12,
    color: "#FFF",
    marginBottom: 2,
    fontWeight: "ultralight",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ffffffff",
  },
  loadingContainer: {
    height: 180,
    justifyContent: "center",
    alignItems: "center",
  },
});
