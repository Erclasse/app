import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  Platform,
  Modal,
  ScrollView,
  Image,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Entypo from "@expo/vector-icons/Entypo";
import { router } from "expo-router";
import {
  useFonts,
  MontserratAlternates_700Bold,
} from "@expo-google-fonts/montserrat-alternates";
import {
  Montserrat_400Regular,
  Montserrat_600SemiBold,
} from "@expo-google-fonts/montserrat";

export default function Cadastro() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [school, setSchool] = useState("");
  const [city, setCity] = useState("");

  const [showSchoolModal, setShowSchoolModal] = useState(false);
  const [showCityModal, setShowCityModal] = useState(false);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [fontsLoaded] = useFonts({
    MontserratAlternates_700Bold,
    Montserrat_400Regular,
    Montserrat_600SemiBold,
  });

  if (!fontsLoaded) return null;

  const formatCPF = (text: string): string => {
    const numbers = text.replace(/\D/g, "");
    if (numbers.length <= 11) {
      return numbers
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d)/, "$1.$2")
        .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    }
    return cpf;
  };

  const gerarCodigoUnico = (): string => {
    return Math.floor(10000 + Math.random() * 90000).toString();
  };

  const handleCriarConta = () => {
    if (!name || !email || !cpf || !school || !city || !password || !confirmPassword) {
      Alert.alert("Erro", "Por favor, preencha todos os campos");
      return;
    }

    if (cpf.replace(/\D/g, "").length !== 11) {
      Alert.alert("Erro", "CPF inválido. Deve ter 11 dígitos.");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Erro", "As senhas não coincidem");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Erro", "A senha deve ter pelo menos 6 caracteres");
      return;
    }
    const codigoUnico = gerarCodigoUnico();
    router.push(`/school-code?codigo=${codigoUnico}&escola=${school}`);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.container}
    >
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Entypo name="chevron-left" size={35} color="#588FB3" />
      </TouchableOpacity>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          {/* LOGO */}
          <Image
            source={require("../assets/images/logo2.png")}
            style={styles.logo}
          />
          <Text style={styles.title}>Cadastre-se{"\n"}como diretor</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputBox}>
            <View style={styles.inputWithIcon}>
              <Ionicons name="person" size={20} color="#588FB3" style={styles.icon} />
              <TextInput
                style={styles.input}
                placeholder="Nome Completo"
                placeholderTextColor="#275459"
                value={name}
                onChangeText={setName}
              />
            </View>
          </View>

          <View style={styles.inputBox}>
            <View style={styles.inputWithIcon}>
              <Ionicons name="mail" size={20} color="#588FB3" style={styles.icon} />
              <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor="#275459"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>
          </View>
          <View style={styles.inputBox}>
            <View style={styles.inputWithIcon}>
              <Text style={styles.cpfLabel}>CPF:</Text>
              <TextInput
                style={styles.inputCpf}
                placeholder="___-___-___-__"
                placeholderTextColor="#275459"
                keyboardType="numeric"
                maxLength={14}
                value={cpf}
                onChangeText={(text) => setCpf(formatCPF(text))}
              />
            </View>
          </View>
          <View style={styles.inputBox}>
            <TouchableOpacity
              style={styles.select}
              onPress={() => setShowSchoolModal(true)}
            >
              <Text style={school ? styles.selectTextFilled : styles.selectText}>
                {school || "Nome da Escola"}
              </Text>
              <Ionicons name="chevron-down" size={20} color="#588FB3" />
            </TouchableOpacity>
          </View>
          <View style={styles.inputBox}>
            <TouchableOpacity
              style={styles.select}
              onPress={() => setShowCityModal(true)}
            >
              <Text style={city ? styles.selectTextFilled : styles.selectText}>
                {city || "Município"}
              </Text>
              <Ionicons name="chevron-down" size={20} color="#588FB3" />
            </TouchableOpacity>
          </View>
          <View style={styles.inputBox}>
            <View style={styles.passwordContainer}>
              <Ionicons name="lock-closed" size={20} color="#588FB3" style={styles.icon} />
              <TextInput
                style={styles.inputPassword}
                placeholder="senha"
                placeholderTextColor="#275459"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
              >
                <Ionicons
                  name={showPassword ? "eye" : "eye-off"}
                  size={22}
                  color="#588FB3"
                />
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.inputBox}>
            <View style={styles.passwordContainer}>
              <Ionicons name="lock-closed" size={20} color="#588FB3" style={styles.icon} />
              <TextInput
                style={styles.inputPassword}
                placeholder="confirmar senha"
                placeholderTextColor="#275459"
                secureTextEntry={!showConfirmPassword}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />
              <TouchableOpacity
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                style={styles.eyeButton}
              >
                <Ionicons
                  name={showConfirmPassword ? "eye" : "eye-off"}
                  size={22}
                  color="#588FB3"
                />
              </TouchableOpacity>
            </View>
          </View>
          <TouchableOpacity style={styles.button} onPress={handleCriarConta}>
            <Text style={styles.buttonText}>Criar conta</Text>
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Já tem uma conta? </Text>
            <TouchableOpacity onPress={() => router.push("/login")}>
              <Text style={styles.footerLink}>Entre</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <Modal visible={showSchoolModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Selecione a Escola</Text>
            
            <TouchableOpacity
              style={styles.modalOption}
              onPress={() => {
                setSchool("Escola Estadual São Paulo");
                setShowSchoolModal(false);
              }}
            >
              <Text style={styles.modalItem}>Escola Estadual São Paulo</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalOption}
              onPress={() => {
                setSchool("Colégio Municipal Centro");
                setShowSchoolModal(false);
              }}
            >
              <Text style={styles.modalItem}>Colégio Municipal Centro</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalOption}
              onPress={() => {
                setSchool("Escola Jardim das Flores");
                setShowSchoolModal(false);
              }}
            >
              <Text style={styles.modalItem}>Escola Jardim das Flores</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalClose}
              onPress={() => setShowSchoolModal(false)}
            >
              <Text style={styles.modalCloseText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal visible={showCityModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Selecione o Município</Text>
            
            <TouchableOpacity
              style={styles.modalOption}
              onPress={() => {
                setCity("São Paulo");
                setShowCityModal(false);
              }}
            >
              <Text style={styles.modalItem}>São Paulo</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalOption}
              onPress={() => {
                setCity("Rio de Janeiro");
                setShowCityModal(false);
              }}
            >
              <Text style={styles.modalItem}>Rio de Janeiro</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalOption}
              onPress={() => {
                setCity("Belo Horizonte");
                setShowCityModal(false);
              }}
            >
              <Text style={styles.modalItem}>Belo Horizonte</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalClose}
              onPress={() => setShowCityModal(false)}
            >
              <Text style={styles.modalCloseText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingHorizontal: 20
  },

  backButton: {
    position: "absolute",
    top: 60,
    left: 20,
    zIndex: 10,
    padding: 5,
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    alignItems: "center",
    paddingBottom: 40,
    paddingTop: 20,
  },

  header: {
    alignItems: "center",
    marginTop: 70,
    marginBottom: 30,
  },

  logo: {
    width: 60,
    height: 60,
    resizeMode: "contain",
    marginBottom: 10,
  },

  logoContainer: {
    marginBottom: 10,
  },

  title: {
    paddingTop: 10,
    fontSize: 23,
    textAlign: "center",
    color: "#5B9AAE",
    fontFamily: "MontserratAlternates_700Bold",
    marginBottom: 5,
  },

  subtitle: {
    fontSize: 22,
    color: "#588FB3",
    fontFamily: "Montserrat_400Regular",
  },

  form: {
    width: "85%",
    maxWidth: 400,
  },

  inputBox: {
    marginBottom: 15,
  },

  inputWithIcon: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#588FB3",
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 55,
    backgroundColor: "#fff",
  },

  icon: {
    marginRight: 10,
  },

  cpfLabel: {
    color: "#588FB3",
    fontSize: 12,
    fontFamily: "Montserrat_600SemiBold",
    marginRight: 10,
  },

  input: {
    flex: 1,
    fontSize: 12,
    fontFamily: "Montserrat_400Regular",
    color: "#333",
  },

  inputCpf: {
    flex: 1,
    fontSize: 12,
    fontFamily: "Montserrat_400Regular",
    color: "#333",
  },

  select: {
    backgroundColor: "#fff",
    borderColor: "#588FB3",
    borderWidth: 1.5,
    paddingHorizontal: 15,
    height: 55,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  selectText: {
    color: "#275459",
    fontSize: 12,
    fontFamily: "Montserrat_400Regular",
  },

  selectTextFilled: {
    color: "#333",
    fontSize: 12,
    fontFamily: "Montserrat_400Regular",
  },

  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#588FB3",
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 55,
    backgroundColor: "#fff",
  },

  inputPassword: {
    flex: 1,
    fontSize: 12,
    fontFamily: "Montserrat_400Regular",
    color: "#333",
  },

  eyeButton: {
    paddingHorizontal: 4,
    paddingVertical: 8,
  },

  button: {
    backgroundColor: "#D1E17E",
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 15,
  },

  buttonText: {
    color: "#588FB3",
    fontFamily: "MontserratAlternates_700Bold",
    fontSize: 14,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 15,
  },

  footerText: {
    color: "#7B7B7B",
    fontSize: 14,
    fontFamily: "Montserrat_400Regular",
  },

  footerLink: {
    color: "#588FB3",
    fontFamily: "Montserrat_600SemiBold",
    textDecorationLine: "underline",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalBox: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    width: "85%",
    maxWidth: 400,
  },

  modalTitle: {
    fontSize: 16,
    fontFamily: "Montserrat_600SemiBold",
    color: "#588FB3",
    textAlign: "center",
    marginBottom: 15,
  },

  modalOption: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#E8E8E8",
  },

  modalItem: {
    fontSize: 14,
    fontFamily: "Montserrat_400Regular",
    color: "#333",
    textAlign: "center",
  },

  modalClose: {
    marginTop: 15,
    paddingVertical: 12,
    backgroundColor: "#dde3e7ff",
    borderRadius: 8,
  },

  modalCloseText: {
    fontSize: 14,
    color: "#588FB3",
    fontFamily: "Montserrat_600SemiBold",
    textAlign: "center",
  },
});