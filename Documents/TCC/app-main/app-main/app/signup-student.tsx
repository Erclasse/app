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
import Entypo from "@expo/vector-icons/Entypo";
import {
  useFonts,
  MontserratAlternates_700Bold,
} from "@expo-google-fonts/montserrat-alternates";
import {
  Montserrat_400Regular,
  Montserrat_600SemiBold,
} from "@expo-google-fonts/montserrat";

import { Ionicons } from "@expo/vector-icons";

export default function SignUpStudentScreen() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [codigoEscola, setCodigoEscola] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [mostrarConfirmarSenha, setMostrarConfirmarSenha] = useState(false);

  const [fontsLoaded] = useFonts({
    MontserratAlternates_700Bold,
    Montserrat_400Regular,
    Montserrat_600SemiBold,
  });

  if (!fontsLoaded) return null;

  const validarCodigoEscola = (codigo: string) =>
    codigo.length === 5 && /^\d+$/.test(codigo);

  const handleSignUp = () => {
    if (!nome || !email || !codigoEscola || !senha || !confirmarSenha) {
      Alert.alert("Erro", "Por favor, preencha todos os campos");
      return;
    }

    if (!validarCodigoEscola(codigoEscola)) {
      Alert.alert("Erro", "Código da escola inválido. Deve ter 5 dígitos.");
      return;
    }

    if (senha !== confirmarSenha) {
      Alert.alert("Erro", "As senhas não coincidem");
      return;
    }

    if (senha.length < 6) {
      Alert.alert("Erro", "A senha deve ter pelo menos 6 caracteres");
      return;
    }

    Alert.alert(
      "Sucesso",
      `Cadastro realizado! Você foi vinculado à escola ${codigoEscola}`,
      [{ text: "OK", onPress: () => router.replace("/(tabs)") }]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.topSection}>
        
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Entypo name="chevron-left" size={35} color="#ffffff" />
        </TouchableOpacity>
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
        <Text style={styles.title}>Cadastre-se{"\n"}como Aluno</Text>
        <View style={styles.formContainer}>
          <View style={styles.inputWrapper}>
            <Ionicons name="person" size={20} color="#588FB3" />
            <TextInput
              style={styles.input}
              placeholder="Nome Completo"
              value={nome}
              onChangeText={setNome}
            />
          </View>

          <View style={styles.inputWrapper}>
            <Ionicons name="mail" size={20} color="#588FB3" />
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputWrapper}>
            <Ionicons name="school" size={20} color="#588FB3" />
            <TextInput
              style={styles.input}
              placeholder="Código da Escola"
              value={codigoEscola}
              onChangeText={setCodigoEscola}
              keyboardType="numeric"
              maxLength={5}
            />
          </View>

          <View style={styles.inputWrapper}>
            <Ionicons name="lock-closed" size={20} color="#588FB3" />
            <TextInput
              style={styles.input}
              placeholder="Senha"
              secureTextEntry={!mostrarSenha}
              value={senha}
              onChangeText={setSenha}
            />
            <TouchableOpacity onPress={() => setMostrarSenha(!mostrarSenha)}>
              <Ionicons
                name={mostrarSenha ? "eye" : "eye-off"}
                size={20}
                color="#588FB3"
              />
            </TouchableOpacity>
          </View>

          <View style={styles.inputWrapper}>
            <Ionicons name="lock-closed" size={20} color="#588FB3" />
            <TextInput
              style={styles.input}
              placeholder="Confirmar Senha"
              secureTextEntry={!mostrarConfirmarSenha}
              value={confirmarSenha}
              onChangeText={setConfirmarSenha}
            />
            <TouchableOpacity
              onPress={() =>
                setMostrarConfirmarSenha(!mostrarConfirmarSenha)
              }
            >
              <Ionicons
                name={mostrarConfirmarSenha ? "eye" : "eye-off"}
                size={20}
                color="#588FB3"
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.signupButton} onPress={handleSignUp}>
            <Text style={styles.signupButtonText}>Criar conta</Text>
          </TouchableOpacity>

          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Já tem uma conta? </Text>
            <TouchableOpacity onPress={() => router.push("/login")}>
              <Text style={styles.loginLink}>Entre</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#588FB3",
  },

  topSection: {
    backgroundColor: "#588FB3",
    paddingTop: 90,
    paddingBottom: 70,
    borderBottomLeftRadius: 90,
    borderBottomRightRadius: 90,
  },

  backButton: {
    position: "absolute",
    top: 60,
    left: 20,
  },

  logoImage: {
    left: "68%",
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
    fontSize: 23,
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

  signupButton: {
    backgroundColor: "#D1E17E",
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 15,
  },

  signupButtonText: {
    color: "#588FB3",
    fontFamily: "MontserratAlternates_700Bold",
    fontSize: 14,
  },

  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 15,
  },

  loginText: {
    color: "#588FB3",
    fontFamily: "Montserrat_400Regular",
  },

  loginLink: {
    color: "#588FB3",
    fontFamily: "Montserrat_600SemiBold",
    textDecorationLine: "underline",
  },
});