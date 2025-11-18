import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useFonts, MontserratAlternates_400Regular, MontserratAlternates_600SemiBold, MontserratAlternates_700Bold } from "@expo-google-fonts/montserrat-alternates";
import { Montserrat_400Regular, Montserrat_600SemiBold, Montserrat_700Bold } from "@expo-google-fonts/montserrat";
import { Poppins_400Regular, Poppins_600SemiBold } from "@expo-google-fonts/poppins";
import { useNavigation } from "@react-navigation/native";
import Entypo from '@expo/vector-icons/Entypo';
import Feather from '@expo/vector-icons/Feather';

interface NewsItem {
  title: string;
  description: string;
  urlToImage: string;
  publishedAt: string;
  url: string;
  content: string;
  source: {
    name: string;
  };
}

interface CategoryScreenProps {
  title: string;
  searchQuery: string;
  icon: string;
}

export default function CategoryScreen({ title, searchQuery, icon }: CategoryScreenProps) {
  const navigation = useNavigation<any>();
  const [articles, setArticles] = useState<NewsItem[]>([]);
  const [filteredArticles, setFilteredArticles] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");

  const [fontsLoaded] = useFonts({
    MontserratAlternates_400Regular,
    MontserratAlternates_600SemiBold,
    MontserratAlternates_700Bold,
    Montserrat_400Regular,
    Montserrat_600SemiBold,
    Montserrat_700Bold,
    Poppins_400Regular,
    Poppins_600SemiBold,
  });

  useEffect(() => {
    fetchArticles();
  }, []);

  useEffect(() => {
    if (searchText.trim() === "") {
      setFilteredArticles(articles);
    } else {
      const filtered = articles.filter((article) => {
        const searchLower = searchText.toLowerCase();
        const titleMatch = article.title?.toLowerCase().includes(searchLower) || false;
        const descMatch = article.description?.toLowerCase().includes(searchLower) || false;
        return titleMatch || descMatch;
      });
      setFilteredArticles(filtered);
    }
  }, [searchText, articles]);

  const fetchArticles = async () => {
    try {
      const apiKey = "22fdc96eac7e4771b85d602f8384da59";
      const response = await fetch(
        `https://newsapi.org/v2/everything?q=${searchQuery}&language=pt&pageSize=50&apiKey=${apiKey}`
      );
      const data = await response.json();

      if (data.articles) {
        setArticles(data.articles);
        setFilteredArticles(data.articles);
      }
    } catch (error) {
      console.error("erro ao buscar artigos:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${year}`;
  };

  if (!fontsLoaded || loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#5A9DBD" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Entypo name="chevron-left" size={35} color="#5A9DBD" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{title}</Text>
      </View>

      {/* barra de pesquisa */}
      <View style={styles.searchContainer}>
        <Feather name="search" size={30} color="#5A9DBD" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder={`Procure algum ${title.toLowerCase()}...`}
          placeholderTextColor="#B0BEC5"
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      {searchText.trim() !== "" && (
        <View style={styles.resultsCounter}>
          <Text style={styles.resultsText}>
            {filteredArticles.length} {filteredArticles.length === 1 ? 'resultado encontrado' : 'resultados encontrados'}
          </Text>
        </View>
      )}

      <ScrollView style={styles.articlesList} showsVerticalScrollIndicator={false}>
        {filteredArticles.length > 0 ? (
          filteredArticles.map((article, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.articleCard}
              onPress={() => navigation.navigate("articleDetail" as never, { 
                article, 
                category: title 
              } as never)}
            >
              <Image
                source={{ uri: article.urlToImage || "https://via.placeholder.com/110x130" }}
                style={styles.articleImage}
              />
              <View style={styles.articleContent}>
                <Text style={styles.categoryLabel}>{title}</Text>
                <Text style={styles.articleTitle} numberOfLines={3}>
                  {article.title}
                </Text>
                <Text style={styles.articleDate}>Sep. {formatDate(article.publishedAt)}</Text>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.noResultsContainer}>
            <Feather name="search" size={60} color="#B0BEC5" />
            <Text style={styles.noResultsText}>Nenhum resultado encontrado</Text>
            <Text style={styles.noResultsSubtext}>Tente usar outras palavras-chave</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: 80,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 30,
    marginBottom: -5,
  },
  backButton: {
    marginLeft: -5,
    marginBottom: 70
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: "MontserratAlternates_700Bold",
    color: "#588FB3",
    textAlign: "center",
    flex: 1,
    marginRight: 35,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E9F4F1",
    marginHorizontal: 30,
    marginBottom: 30,
    borderRadius: 25,
    paddingHorizontal: -35,
    height: 50,
  },
  searchIcon: {
    marginRight: 5,
    marginLeft: 35,
  },
  searchInput: {
    flex: 1,
    fontSize: 12,
    fontFamily: "Poppins_400Regular",
    color: "#333",
  },

  resultsCounter: {
    paddingHorizontal: 30,
    marginBottom: 15,
  },
  resultsText: {
    fontSize: 14,
    fontFamily: "Poppins_600SemiBold",
    color: "#5A9DBD",
  },
  articlesList: {
    paddingHorizontal: 30,
  },
  articleCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    marginBottom: 25,
    overflow: "hidden",
    borderWidth: 1.5,
    borderColor: "#C5E6DD",
    height: 143,
  },
  articleImage: {
    width: 140,
    height: "100%",
    backgroundColor: "#E0E0E0",
  },
  articleContent: {
    flex: 1,
    padding: 15,
    justifyContent: "space-between",
  },
  categoryLabel: {
    fontSize: 12,
    fontFamily: "Poppins_400Regular",
    color: "#5A9DBD",
    fontWeight: "500",
    marginBottom: 4,
  },
  articleTitle: {
    fontSize: 12,
    fontFamily: "Montserrat_700Bold",
    color: "#2C3E50",
    lineHeight: 18,
    flex: 1,
  },
  articleDate: {
    fontSize: 11,
    fontFamily: "Poppins_400Regular",
    color: "#95A5A6",
    marginTop: 2,
  },
  noResultsContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },
  noResultsText: {
    fontSize: 15,
    fontFamily: "Montserrat_600SemiBold",
    color: "#5A9DBD",
    textAlign: "center",
    marginTop: 20,
  },
  noResultsSubtext: {
    fontSize: 12,
    fontFamily: "Poppins_400Regular",
    color: "#B0BEC5",
    marginTop: 8,
  },
});