import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import NewsCarousel from "../../components/NewsCarousel";

const { width } = Dimensions.get("window");

const categories = [
  { label: "Artigos", icon: "file-document-outline", color: "#E3F2FD", screen: "artigos" },
  { label: "Curiosidades", icon: "head-lightbulb-outline", color: "#D1E17E", screen: "curiosidades" },
  { label: "Checklists", icon: "checkbox-marked-circle-outline", color: "#C5E6DD", screen: "checklists" },
  { label: "Equipamentos", icon: "chair-rolling", color: "#E3F2FD", screen: "equipamentos" },
];

export default function MateriaisScreen() {
  const [activeTab, setActiveTab] = useState<"materiais" | "treinamentos">("materiais");
  const navigation = useNavigation<any>();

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
                activeOpacity={0.7}
              >
                <MaterialCommunityIcons
                  name={category.icon as any}
                  size={60}
                  color="#5A9DBD"
                />
                <Text style={styles.categoryLabel}>{category.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      ) : (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>Tela de Treinamentos</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffffff",
    paddingTop: 80,
  },
  tabContainer: {
    flexDirection: "row",
    paddingHorizontal: 30,
    marginBottom: 25,
    gap: 75,
    justifyContent: "center",
  },
  tab: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#B0BEC5",
    paddingBottom: 10,
  },
  activeTab: {
    color: "#4B779B",
    borderBottomWidth: 2,
    borderBottomColor: "#4B779B",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 30,
    justifyContent: "space-between",
    gap: 14,

  },
  categoryCard: {
    width: 150,
    height: 130,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000000ff",
    shadowOffset: { width: 8, height: 6 },
    shadowOpacity: 250,
    shadowRadius: 10,
    elevation: 7,
  },
  categoryLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#4B779B",
    marginTop: 10,
    textAlign: "center",
  },
  placeholder: {
    height: 300,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    fontSize: 16,
    color: "#777",
  },
});