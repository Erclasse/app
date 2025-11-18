import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function treinamentos() {
  const [activeTab, setActiveTab] = useState<"materiais" | "treinamentos">("treinamentos");
  const [filter, setFilter] = useState<"tudo" | "dia" | "escola">("tudo");
  const navigation = useNavigation();

  const treinamentos = [
    {
      id: 1,
      title: "Ambiente de Trabalho",
      type: "dia",
      image: require("../../assets/images/maca.png"),
      screen: "TreinamentoDetalhe",
    },
    {
      id: 2,
      title: "Ambiente Escolar",
      type: "escola",
      image: require("../../assets/images/maca.png"),
      screen: "TreinamentoDetalhe",
    },
    {
      id: 3,
      title: "Ambiente de Trabalho",
      type: "dia",
      image: require("../../assets/images/maca.png"),
      screen: "TreinamentoDetalhe",
    },
  ];

  const filteredTreinamentos =
    filter === "tudo" ? treinamentos : treinamentos.filter((t) => t.type === filter);

  return (
    <ScrollView style={styles.container}>
      {/* Tabs superiores */}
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

      {/* Filtros */}
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[styles.filterButton, filter === "tudo" && styles.filterActive]}
          onPress={() => setFilter("tudo")}
        >
          <Text
            style={[styles.filterText, filter === "tudo" && styles.filterTextActive]}
          >
            Tudo
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterButton, filter === "dia" && styles.filterActive]}
          onPress={() => setFilter("dia")}
        >
          <Text style={[styles.filterText, filter === "dia" && styles.filterTextActive]}>
            Durante o dia
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterButton, filter === "escola" && styles.filterActive]}
          onPress={() => setFilter("escola")}
        >
          <Text style={[styles.filterText, filter === "escola" && styles.filterTextActive]}>
            Escola
          </Text>
        </TouchableOpacity>
      </View>

      {/* Lista de treinamentos */}
      <View style={styles.listContainer}>
        {filteredTreinamentos.map((item) => (
          <View key={item.id} style={styles.card}>
            <View>
              <Text style={styles.title}>{item.title}</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate(item.screen, { id: item.id })}
              >
                <Text style={styles.link}>Mostrar mais →</Text>
              </TouchableOpacity>
            </View>
            <Image source={item.image} style={styles.image} />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
  },
  tabContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  tab: {
    fontSize: 18,
    fontWeight: "600",
    color: "#A0B0C0",
    paddingBottom: 8,
  },
  activeTab: {
    color: "#3A7CA5",
    borderBottomWidth: 2,
    borderBottomColor: "#3A7CA5",
  },
  filterContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
  },
  filterButton: {
    backgroundColor: "#E8F1F5",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
  },
  filterActive: {
    backgroundColor: "#3A7CA5",
  },
  filterText: {
    color: "#3A7CA5",
    fontWeight: "600",
  },
  filterTextActive: {
    color: "#fff",
  },
  listContainer: {
    marginBottom: 30,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#EAF4F2",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 17,
    color: "#3A7CA5",
    fontWeight: "600",
    marginBottom: 4,
  },
  link: {
    color: "#3A7CA5",
    fontWeight: "500",
  },
  image: {
    width: 70,
    height: 70,
    resizeMode: "contain",
  },
});