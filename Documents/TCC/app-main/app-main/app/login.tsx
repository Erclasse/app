import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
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
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "@/contexts/AuthContext";

export default function LoginScreen() {
  const { loginAsStudent, loginAsDirector } = useAuth();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const [fontsLoaded] = useFonts({
    MontserratAlternates_700Bold,
    Montserrat_400Regular,
    Montserrat_600SemiBold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const handleLogin = async () => {
    if (!email || !senha) {
      Alert.alert("Erro", "Por favor, preencha todos os campos");
      return;
    }

    try {
      // Aqui você verificaria com sua API se é aluno ou diretor
      // Por enquanto, vamos simular baseado no email
      const isDirector = email.includes("diretor") || email.includes("@escola");
      
      if (isDirector) {
        await loginAsDirector({
          id: Date.now().toString(),
          nome: "Diretor Teste",
          email,
          tipo: 'diretor',
          codigoEscola: "12345",
        });
        router.replace("/(director)");
      } else {
        await loginAsStudent({
          id: Date.now().toString(),
          nome: "Aluno Teste",
          email,
          tipo: 'aluno',
          escolaId: "12345",
        });
        router.replace("/(tabs)");
      }
    } catch (error) {
      Alert.alert("Erro", "Erro ao fazer login");
    }
  };

  const handleTestMode = () => {
    router.replace("/(tabs)");
  };

  const handleForgotPassword = () => {
    Alert.alert(
      "Recuperar Senha",
      "Funcionalidade de recuperação de senha em desenvolvimento"
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.topSection}>
        <Image
          source={require("../assets/images/logo.png")}
          style={styles.logoImage}
        />
      </View>

      <ScrollView
        style={styles.bottomSection}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Entre</Text>

        <View style={styles.formContainer}>
          <View style={styles.inputWrapper}>
            <Ionicons name="person" size={20} color="#588FB3" />
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#A0A0A0"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputWrapper}>
            <Ionicons name="lock-closed" size={20} color="#588FB3" />
            <TextInput
              style={styles.input}
              placeholder="Senha"
              placeholderTextColor="#A0A0A0"
              value={senha}
              onChangeText={setSenha}
              secureTextEntry={!mostrarSenha}
              autoCapitalize="none"
            />
            <TouchableOpacity onPress={() => setMostrarSenha(!mostrarSenha)}>
              <Ionicons
                name={mostrarSenha ? "eye" : "eye-off"}
                size={20}
                color="#588FB3"
              />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={styles.forgotPassword}
            onPress={handleForgotPassword}
          >
            <Text style={styles.forgotPasswordText}>Esqueceu sua senha?</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>Entre</Text>
          </TouchableOpacity>

          <View style={styles.signupContainer}>
            <Text style={styles.signupText}>Não tem uma conta? </Text>
            <TouchableOpacity onPress={() => router.push("/signup-choice")}>
              <Text style={styles.signupLink}>Crie uma</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.testButton} onPress={handleTestMode}>
            <Text style={styles.testButtonText}>Usar como Teste</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#588FB3",
  },

  topSection: {
    backgroundColor: "#588FB3",
    paddingTop: 90,
    paddingBottom: 70,
    borderBottomLeftRadius: 70,
    borderBottomRightRadius: 70,
  },

  logoImage: {
    left: "15%",
    width: 60,
    height: 60,
    resizeMode: "contain",
  },

  bottomSection: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    marginTop: -40,
    borderTopLeftRadius: 70,
    borderTopRightRadius: 70,
  },

  scrollContent: {
    padding: 30,
    paddingBottom: 0,
  },

  title: {
    paddingTop: 10,
    fontSize: 30,
    textAlign: "center",
    color: "#5B9AAE",
    fontFamily: "MontserratAlternates_700Bold",
    marginBottom: 30,
  },

  formContainer: {
    paddingHorizontal: 20,
    width: "100%",
  },

  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#588FB3",
    paddingHorizontal: 15,
    height: 57,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 4,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontFamily: "Montserrat_400Regular",
    fontSize: 12,
    color: "#275459",
  },

  forgotPassword: {
    marginBottom: 20,
  },

  forgotPasswordText: {
    fontSize: 12,
    color: "#588FB3",
    fontFamily: "Montserrat_400Regular",
  },

  loginButton: {
    backgroundColor: "#D1E17E",
    paddingVertical: 18,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  loginButtonText: {
    color: "#588FB3",
    fontSize: 16,
    fontFamily: "Montserrat_600SemiBold",
  },

  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  signupText: {
    fontSize: 13,
    color: "#588FB3",
    fontFamily: "Montserrat_400Regular",
  },

  signupLink: {
    fontSize: 13,
    color: "#588FB3",
    fontFamily: "Montserrat_600SemiBold",
    textDecorationLine: "underline",
  },

  testButton: {
    backgroundColor: "#588FB3",
    height: 60,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  testButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontFamily: "Montserrat_600SemiBold",
  },
});