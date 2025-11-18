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

export interface NewsItem {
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

      const query = encodeURIComponent(
        "escola OR educação OR 'saúde escolar' OR ergonomia OR postura OR mochila OR estudante OR professor OR bullying OR merenda OR bem-estar OR aprendizagem OR saúde mental OR 'ambiente escolar'"
      );

      const response = await fetch(
        `https://newsapi.org/v2/everything?q=${query}&language=pt&sortBy=publishedAt&pageSize=40&apiKey=${apiKey}`
      );

      const data: { articles: NewsItem[] } = await response.json();

      const filtered = data.articles.filter((item: NewsItem) => {
        if (!item?.urlToImage || !item?.title) return false;

        const t = item.title.toLowerCase();
        const d = item.description?.toLowerCase() ?? "";

        return (
          t.includes("escola") ||
          t.includes("saúde") ||
          t.includes("postura") ||
          t.includes("ergonomia") ||
          t.includes("mochila") ||
          t.includes("educação") ||
          t.includes("estudante") ||
          t.includes("professor") ||
          t.includes("bem-estar") ||
          t.includes("ensino") ||
          d.includes("saúde") ||
          d.includes("educação") ||
          d.includes("ergonomia") ||
          d.includes("estudante")
        );
      });

      setNews(filtered.slice(0, 20)); 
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
      {news.map((item: NewsItem, index: number) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          activeOpacity={0.85}
          onPress={() => Linking.openURL(item.url)}
        >
          <Image source={{ uri: item.urlToImage }} style={styles.image} />

          <View style={styles.overlay}>
            <Text style={styles.date}>{formatDate(item.publishedAt)}</Text>

            <Text style={styles.title} numberOfLines={3}>
              {item.title}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  carousel: { marginBottom: 20 },
  carouselContent: {
    paddingHorizontal: 30,
    gap: 12,
  },
  card: {
    width: 315,
    height: 210,
    borderRadius: 25,
    overflow: "hidden",
    backgroundColor: "#CDEBF0",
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
    padding: 20,
  },
  date: {
    fontSize: 10,
    fontFamily: "Montserrat_400Regular",
    color: "#FFF",
    marginBottom: 4,
  },
  title: {
    fontSize: 13,
    fontFamily: "MontserratAlternates_600SemiBold",
    color: "#FFF",
    lineHeight: 20,
  },
  loadingContainer: {
    height: 180,
    justifyContent: "center",
    alignItems: "center",
  },
});
