import React from "react";
import {Poppins_400Regular,Poppins_500Medium,Poppins_600SemiBold, Poppins_700Bold,} from "@expo-google-fonts/poppins";
import {useFonts,MontserratAlternates_400Regular,MontserratAlternates_600SemiBold,MontserratAlternates_700Bold,} from "@expo-google-fonts/montserrat-alternates";
import {Montserrat_400Regular,Montserrat_600SemiBold,Montserrat_700Bold,} from "@expo-google-fonts/montserrat";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function Formulario() {
  const router = useRouter();
  const [fontsLoaded] = useFonts({
        MontserratAlternates_400Regular,
        MontserratAlternates_600SemiBold,
        MontserratAlternates_700Bold,
        Montserrat_400Regular,
        Montserrat_600SemiBold,
        Montserrat_700Bold,
        Poppins_400Regular,
        Poppins_500Medium,
        Poppins_600SemiBold,
        Poppins_700Bold,
      });

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Seus formulários</Text>
      <View style={styles.card}>
        <MaterialCommunityIcons name="clipboard-edit-outline" size={40} color="#4B779B" />
        <Text style={styles.cardTitle}>Seu formulário</Text>
      </View>

      <TouchableOpacity
        style={styles.respondButton}
        onPress={() => router.push("/(tabs)/ActiveFormScreen")}
      >
        <Text style={styles.respondButtonText}>Responder</Text>
      </TouchableOpacity>
      <Text style={[styles.sectionTitle2, { marginTop: 35 }]}>Histórico</Text>

      <View style={styles.card2}>
        <Text style={styles.cardTitle}>Avaliação Completa</Text>
        <Text style={styles.cardSubtitle}>15/03/2024 - 78% completada</Text>

        <View style={styles.progressBarContainer}>
          <View style={[styles.progressFill, { width: "78%" }]} />
        </View>
      </View>

      <TouchableOpacity style={styles.viewButton}>
        <Text style={styles.viewButtonText}>Visualizar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 30,
    paddingTop: 70,
  },
  sectionTitle: {
    fontSize: 22,
    color: "#588fb3",
    marginTop: 35,
    marginBottom: 45,
    fontFamily: "MontserratAlternates_700Bold",
    textAlign: "center",
  },

  sectionTitle2: {
    fontSize: 20,
    color: "#588fb3",
    marginBottom: 15,
    fontFamily: "MontserratAlternates_700Bold",
  },


  card: {
    backgroundColor: "#fff",
    height: 75,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: "#588FB3",
    paddingVertical: 18,
    paddingHorizontal: 20,
    shadowColor: "#275459",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    marginBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },

  cardTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#588fb3",
    fontFamily: "Poppins_400Regular",

  },
  cardSubtitle: {
    fontSize: 10,
    color: "#326180ff",
    marginTop: 4,
    marginBottom: 6,
    fontFamily: "Poppins_400Regular",
  },

  card2: {
    backgroundColor: "#fff",
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: "#588FB3",
    paddingVertical: 25,
    paddingHorizontal: 20,
    shadowColor: "#275459",
    shadowRadius: 4,
    marginBottom: 20,
    textAlign: "center",
    },    

  progressBarContainer: {
    height: 8,
    width: "100%",
    backgroundColor: "#E2F0F0",
    borderRadius: 3,
    marginTop: 8,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#588fb3",
    borderRadius: 3,
  },
  respondButton: {
    alignSelf: "flex-end",
    backgroundColor: "#D1E17E",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    shadowColor: "#275459",
    shadowOpacity: 0.15,
    shadowOffset: { width: 10, height: 3 },
    shadowRadius: 4,
  },
  respondButtonText: {
    color: "#275459",
    fontSize: 13,    
    fontFamily: "Poppins_400Regular",
  },
  viewButton: {
    alignSelf: "flex-end",
    backgroundColor: "#BCE9E3",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    shadowColor: "#275459",
    shadowOpacity: 0.1,
    shadowOffset: { width: 15, height: 10 },
    shadowRadius: 3,
  },
  viewButtonText: {
    color: "#275459",
    fontSize: 15,
    fontFamily: "Poppins_400Regular",
  },
});
