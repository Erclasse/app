import React, { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator } from "react-native";
import { useFonts, MontserratAlternates_400Regular, MontserratAlternates_600SemiBold, MontserratAlternates_700Bold } from "@expo-google-fonts/montserrat-alternates";
import { Montserrat_400Regular, Montserrat_600SemiBold, Montserrat_700Bold } from "@expo-google-fonts/montserrat";
import { Poppins_400Regular, Poppins_600SemiBold } from "@expo-google-fonts/poppins";
import NewsCarousel from "../../components/NewsCarousel";
import TreinamentosScreen from "./treinamentos";

const { width } = Dimensions.get("window");

const categories = [
  { label: "Curiosidades", icon: "head-lightbulb-outline", color: "#E2F097", screen: "curiosidades" },
  { label: "Equipamentos", icon: "chair-rolling", color: "#C1D6E3", screen: "equipamentos" },
  { label: "Artigos", icon: "file-document-outline", color: "#ffffffff", screen: "artigos" },
  { label: "Especialistas", icon: "doctor", color: "#C5E6DD", screen: "especialistas" },
];

export default function MateriaisScreen() {
  const [activeTab, setActiveTab] = useState<"materiais" | "treinamentos">("materiais");
  const navigation = useNavigation<any>();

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

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#4B779B" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.tabContainer}>
        <TouchableOpacity onPress={() => setActiveTab("materiais")}>
          <Text style={[styles.tab, activeTab === "materiais" && styles.activeTab]}>
            Materiais
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setActiveTab("treinamentos")}>
          <Text style={[styles.tab, activeTab === "treinamentos" && styles.activeTab]}>
            Treinamentos
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === "materiais" ? (
        <>
          <NewsCarousel />

          <View style={styles.grid}>
            {categories.map((category, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.categoryCard, { backgroundColor: category.color }]}
                onPress={() => navigation.navigate(category.screen as never)}
                activeOpacity={0.7}>
                  
                <MaterialCommunityIcons
                  name={category.icon as any}
                  size={50}
                  color="#5A9DBD"
                />
                <Text style={styles.categoryLabel}>{category.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      ) : (
        <TreinamentosScreen />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffffff",
    paddingTop: 100,
  },
  tabContainer: {
    flexDirection: "row",
    paddingHorizontal: 30,
    marginBottom: 35,
    gap: 30,
    justifyContent: "center",
    
  },
  tab: {
    fontSize: 20,
    fontFamily: "MontserratAlternates_700Bold",
    color: "#B0BEC5",
    paddingBottom: 15,

  },
  activeTab: {
    color: "#588FB3",
    borderBottomWidth: 2,
    borderBottomColor: "#4B779B",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 30,
    justifyContent: "space-between",
    gap: 13,
  },
  categoryCard: {
    width: 150,
    height: 122,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000000ff",
    shadowOffset: { width: 3, height: 6 },
    shadowOpacity: 250,
    shadowRadius: 10,
    elevation: 8,
  },
  
  categoryLabel: {
    fontSize: 11,
    fontFamily: "MontserratAlternates_600SemiBold",
    color: "#4B779B",
    marginTop: 12,
    textAlign:"center",
  },
});