import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
} from "react-native";
import { router } from "expo-router";

import {
  useFonts,
  MontserratAlternates_700Bold,
} from "@expo-google-fonts/montserrat-alternates";

import {
  Montserrat_400Regular,
  Montserrat_600SemiBold,
} from "@expo-google-fonts/montserrat";

export default function WelcomeScreen() {
  const [fontsLoaded] = useFonts({
    MontserratAlternates_700Bold,
    Montserrat_400Regular,
    Montserrat_600SemiBold,
  });

  if (!fontsLoaded) return null;

  const handleLogin = () => {
    router.push("/login");
  };

  const handleSignUp = () => {
    router.push("/signup-choice");
  };

  return (
    <View style={styles.container}>
      <View style={styles.topSection}>
        <View style={styles.logoContainer}>
          <View style={styles.logo}>
            <Image
              source={require("../assets/images/logo.png")}
              style={styles.logoImage}
            />
          </View>
        </View>

        <Text style={styles.welcomeText}>Seja bem-vindo!</Text>
      </View>

      <View style={styles.bottomSection}>
        <View style={styles.buttonContainer}>
          
          <TouchableOpacity
            style={styles.buttonPrimary}
            onPress={handleLogin}
          >
            <Text style={styles.buttonPrimaryText}>Entre</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.buttonSecondary}
            onPress={handleSignUp}
          >
            <Text style={styles.buttonSecondaryText}>Cadastre-se</Text>
          </TouchableOpacity>

          <Text style={styles.termsText}>
            Ao criar uma conta, você aceita{"\n"}

            <Text
              style={styles.termsLink}
              onPress={() => router.push("/terms")}
            >
              Termos de Uso
            </Text>

            {" "}e{" "}

            <Text
              style={styles.termsLink}
              onPress={() => router.push("/privacy")}
            >
              Política de Privacidade
            </Text>
          </Text>

        </View>
      </View>
    </View>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#588FB3",
  },
  topSection: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 80,
    
  },
  logoContainer: {
    marginBottom: 30,
  },
  logo: {
    width: 120,
    height: 120,
    justifyContent: "center",
  },

  logoImage: {
    width: "100%",
    height: "100%",
  },
  welcomeText: {
    fontSize: 25,
    color: "#FFFFFF",
    fontFamily: "Montserrat_600SemiBold",
    marginTop: 10,
  },
  bottomSection: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 70,
    borderTopRightRadius: 70,
    paddingTop: 40,
    paddingBottom: 60,
    paddingHorizontal: 30,
    minHeight: 300,
  },
  buttonContainer: {
    width: "100%",
    marginHorizontal: 10,
  },
  buttonPrimary: {
    backgroundColor: "#588FB3",
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonPrimaryText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontFamily: "Montserrat_600SemiBold",
  },
  buttonSecondary: {
    backgroundColor: "#D1E17E",
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonSecondaryText: {
    color: "#588FB3",
    fontSize: 15,
    fontFamily: "Montserrat_600SemiBold",
  },
  termsText: {
    textAlign: "center",
    fontSize: 11,
    color: "#999999",
    fontFamily: "Montserrat_400Regular",
    lineHeight: 18,
    marginTop: 10,
  },
  termsLink: {
    color: "#588FB3",
    textDecorationLine: "underline",
  },
});
