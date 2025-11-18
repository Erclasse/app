import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View, Image, ActivityIndicator } from "react-native";
import { router } from "expo-router";
import { useFonts, MontserratAlternates_400Regular, MontserratAlternates_600SemiBold, MontserratAlternates_700Bold } from "@expo-google-fonts/montserrat-alternates";
import { Montserrat_400Regular, Montserrat_600SemiBold, Montserrat_700Bold } from "@expo-google-fonts/montserrat";
import { Poppins_400Regular, Poppins_600SemiBold } from "@expo-google-fonts/poppins";

export default function TreinamentosScreen() {
  const [filter, setFilter] = useState<"tudo" | "dia" | "escola">("tudo");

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

  const treinamentos = [
    {
      id: 1,
      title: "Ambiente de Trabalho",
      type: "dia",
      image: require("../../assets/images/pessoa.png"),
    },
    {
      id: 2,
      title: "Ambiente Escolar",
      type: "escola",
      image: require("../../assets/images/pessoa.png"),
    },
    {
      id: 3,
      title: "Ambiente de Trabalho Seguro",
      type: "dia",
      image: require("../../assets/images/pessoa.png"),
    },
  ];

  const filtered = filter === "tudo" ? treinamentos : treinamentos.filter(t => t.type === filter);

  return (
    <View style={styles.container}>
      <View style={styles.filterContainer}>
        {["tudo", "dia", "escola"].map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterButton, filter === f && styles.filterActive]}
            onPress={() => setFilter(f as any)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f === "tudo" ? "Tudo" : f === "dia" ? "Durante o dia" : "Escola"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {filtered.map((item) => (
        <View key={item.id} style={styles.card}>
          <View style={styles.textContainer}>
            <Text style={styles.title}>{item.title}</Text>
            <TouchableOpacity
              onPress={() => router.push({
                pathname: '/treinamentoDetail',
                params: { id: item.id.toString() }
              })}
            >
              <Text style={styles.link}>Mostrar mais →</Text>
            </TouchableOpacity>
          </View>
          <Image source={item.image} style={styles.image} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 30,
  },
  filterContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
  },
  filterButton: {
    backgroundColor: "#D1E17E",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 50,
  },
  filterActive: {
    backgroundColor: "#C5E6DD",
  },
  filterText: {
    color: "#044950",
    fontFamily: "Poppins_400Regular",
  },
  filterTextActive: {
    color: "#044950",
    fontFamily: "Poppins_400Regular",
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#E3F1ED",
    height: 150,
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  textContainer: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 16,
    color: "#588FB3",
    fontFamily: "MontserratAlternates_700Bold",
    marginBottom: 6,
  },
  link: {
    color: "#749D9F",
    fontFamily: "Montserrat_600SemiBold",
  },
  image: {
    width: 100,
    height: 110,
    resizeMode: "contain",
  },
});