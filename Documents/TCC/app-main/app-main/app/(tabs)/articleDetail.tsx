import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useFonts, MontserratAlternates_400Regular, MontserratAlternates_600SemiBold, MontserratAlternates_700Bold } from "@expo-google-fonts/montserrat-alternates";
import { Montserrat_400Regular, Montserrat_600SemiBold, Montserrat_700Bold } from "@expo-google-fonts/montserrat";
import { Poppins_400Regular, Poppins_600SemiBold } from "@expo-google-fonts/poppins";
import Entypo from '@expo/vector-icons/Entypo';

interface RouteParams {
  article: {
    title: string;
    description: string;
    content: string;
    urlToImage: string;
    publishedAt: string;
    source: {
      name: string;
    };
  };
  category: string;
}

export default function ArticleDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { article, category } = route.params as RouteParams;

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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const year = date.getFullYear();
    return `Sep. ${day}-${year}`;
  };

  const cleanContent = (content: string) => {
    if (!content) return article.description || "";
    return content.replace(/\[\+\d+ chars\]/g, "").trim();
  };

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: article.urlToImage || "https://via.placeholder.com/400x250" }}
            style={styles.image}
          />
          
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => navigation.goBack()}
          >
            <Entypo name="chevron-left" size={32} color="#5A9DBD" />
          </TouchableOpacity>
        </View>

        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{category}</Text>
        </View>

        <Text style={styles.title}>{article.title}</Text>

        <Text style={styles.date}>{formatDate(article.publishedAt)}</Text>

        <Text style={styles.body}>
          {cleanContent(article.content)}
          {article.description && "\n\n"}
          {article.description}
        </Text>
        {article.source?.name && (
          <Text style={styles.source}>Fonte: {article.source.name}</Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  imageContainer: {
    position: "relative",
    width: "100%",
    height: 250,
  },
  image: {
    width: "100%",
    height: "100%",
    backgroundColor: "#E0E0E0",
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  backButton: {
    position: "absolute",
    top: 70,
    left: 30,
    zIndex: 10,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 12,
    width: 45,
    height: 45,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 5,
  },
  categoryBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#C5E6DD",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 25,
    marginLeft: 30,
  },
  categoryText: {
    fontSize: 13,
    fontFamily: "Poppins_400Regular",
    color: "#5A9DBD",
    fontWeight: "500",
  },
  title: {
    fontSize: 20,
    fontFamily: "Montserrat_700Bold",
    color: "#5A9DBD",
    marginTop: 15,
    marginHorizontal: 20,
    lineHeight: 26,
  },
  date: {
    fontSize: 12,
    fontFamily: "Poppins_400Regular",
    color: "#95A5A6",
    marginTop: 8,
    marginHorizontal: 20,
  },
  body: {
    fontSize: 13,
    fontFamily: "Poppins_400Regular",
    color: "#4A5568",
    lineHeight: 22,
    marginTop: 20,
    marginHorizontal: 20,
    textAlign: "justify",
  },
  source: {
    fontSize: 12,
    fontFamily: "Poppins_400Regular",
    color: "#95A5A6",
    fontStyle: "italic",
    marginTop: 25,
    marginHorizontal: 20,
  },
});