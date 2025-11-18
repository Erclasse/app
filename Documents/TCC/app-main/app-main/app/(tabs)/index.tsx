import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.logoutIcon} onPress={() => router.replace("/welcome")}>
        <MaterialCommunityIcons name="logout" size={31} color="#4B779B" />
      </TouchableOpacity>

      <View style={styles.header}>
        <View>
          <Text style={styles.welcome}>Seja bem vindo,</Text>
          <Text style={styles.name}>*nome*</Text>
        </View>
        <View style={styles.avatar}>
          <MaterialCommunityIcons name="account" size={60} color="#4B779B" />
        </View>
      </View>

      <View style={styles.logoContainer}>
        <Image
          source={require("../../assets/images/erclass_logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <TouchableOpacity
        style={styles.formButton}
        activeOpacity={0.8}
        
        onPress={() => router.push("/formulario")}
      >
        <MaterialCommunityIcons name="clipboard-edit-outline" size={70} color="#4B779B" />
        <Text style={styles.formButtonText}>
          Responda seus{"\n"}
          formulários
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffffff",
    paddingHorizontal: 30,
    paddingVertical: 30,
    paddingTop: 100,
  },
  logoutIcon: {
    position: "absolute",
    top: 80,
    right: 30,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 50,
  },
  welcome: {
    fontSize: 30,
    color: "#4B779B",
    fontWeight: "bold",
    marginTop: 50,
  },
  name: {
    fontSize: 28,
    color: "#4B779B",
    marginTop: 5,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginTop: 50,
    backgroundColor: "#CFE3E6",
    justifyContent: "center",
    alignItems: "center",
  },
  logoContainer: {
    alignItems: "center",
    marginTop: 10,
    marginBottom: 50,
    paddingHorizontal: 30,

  },
  logo: {
    width: 280,
    height: 80,
  },
  formButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    width: 320,
    height: 123,
    borderWidth: 1,
    borderColor: "#4B779B",
    borderRadius: 20,
    backgroundColor: "#FFF",
    shadowColor: "#4B779B",
    shadowOffset: { width: 13, height: 8 },
    shadowRadius: 8,
    elevation: 8,
  },
  formButtonText: {
    textAlign: "center",
    justifyContent: "center",
    fontSize: 23,
    color: "#4B779B",
    marginLeft: 12,
  },
});