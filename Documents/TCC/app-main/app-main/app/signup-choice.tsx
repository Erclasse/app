import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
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

export default function SignUpChoiceScreen() {
  const [fontsLoaded] = useFonts({
    MontserratAlternates_700Bold,
    Montserrat_400Regular,
    Montserrat_600SemiBold,
  });

  if (!fontsLoaded) return null;

  const handleStudentSignUp = () => router.push("/signup-student");
  const handleDirectorSignUp = () => router.push("/signup-director");
  const handleTestMode = () => router.replace("/(tabs)");
  const handleBackToWelcome = () => router.back();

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
      </View>

      <View style={styles.bottomSection}>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.buttonStudent}
            onPress={handleStudentSignUp}
          >
            <Text style={styles.buttonStudentText}>
              Cadastre-se como aluno
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buttonDirector}
            onPress={handleDirectorSignUp}
          >
            <Text style={styles.buttonDirectorText}>
              Cadastre-se como diretor
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buttonTest} onPress={handleTestMode}>
            <Text style={styles.buttonTestText}>Usar como Teste</Text>
          </TouchableOpacity>

          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Já tem uma conta? </Text>
            <TouchableOpacity onPress={() => router.push("/login")}>
              <Text style={styles.loginLink}>Entre</Text>
            </TouchableOpacity>
          </View>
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
    alignItems: "center",
  },

  logo: {
    width: 100,
    height: 100,
    justifyContent: "center",
  },

  logoImage: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },

  bottomSection: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 70,
    borderTopRightRadius: 70,
    paddingTop: 70,
    paddingBottom: 120,
    paddingHorizontal: 30,
    minHeight: 420,
  },

  buttonContainer: {
    width: "100%",
    paddingHorizontal: 10,
  },

  buttonStudent: {
    backgroundColor: "#C5E6DD",
    paddingVertical: 20,
    borderRadius: 50,
    alignItems: "center",
    marginBottom: 15,
    elevation: 3,
  },

  buttonStudentText: {
    color: "#588FB3",
    fontSize: 14,
    fontFamily: "Montserrat_600SemiBold",
    textAlign: "center",
  },

  buttonDirector: {
    backgroundColor: "#D1E17E",
    paddingVertical: 20,
    borderRadius: 50,
    alignItems: "center",
    marginBottom: 15,
    elevation: 3,
  },

  buttonDirectorText: {
    color: "#588FB3",
    fontSize: 14,
    fontFamily: "Montserrat_600SemiBold",
    textAlign: "center",
  },

  buttonTest: {
    backgroundColor: "#588FB3",
    paddingVertical: 20,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 20,
    elevation: 3,
  },

  buttonTestText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontFamily: "Montserrat_600SemiBold",
  },

  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 30,
  },

  loginText: {
    fontSize: 14,
    color: "#588FB3",
    fontFamily: "Montserrat_400Regular",
  },

  loginLink: {
    fontSize: 14,
    color: "#588FB3",
    fontFamily: "Montserrat_600SemiBold",
    textDecorationLine: "underline",
  },
});
