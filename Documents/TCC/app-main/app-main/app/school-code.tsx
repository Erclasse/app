import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useFonts, MontserratAlternates_700Bold } from "@expo-google-fonts/montserrat-alternates";
import { Montserrat_400Regular, Montserrat_600SemiBold } from "@expo-google-fonts/montserrat";

export default function SchoolCodeScreen() {
  const params = useLocalSearchParams();
  const codigo = params.codigo as string;
  const escola = params.escola as string;
  const [mostrarQR, setMostrarQR] = useState(false);

  const [fontsLoaded] = useFonts({
    MontserratAlternates_700Bold,
    Montserrat_400Regular,
    Montserrat_600SemiBold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const handleGerarQR = () => {
    setMostrarQR(true);
    router.push(`/qr-code?codigo=${codigo}&escola=${escola}`);
  };

  const handleVoltarInicio = () => {
    router.replace("/welcome");
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.codigo}>{codigo}</Text>
        
        <View style={styles.textContainer}>
          <Text style={styles.descricao}>
            Este é seu codigo{"\n"}
            Use ele para entrar na{"\n"}
            sua conta.
          </Text>
          <Text style={styles.destaque}>SEU CÓDIGO É ÚNICO!</Text>
        </View>

        <TouchableOpacity
          style={styles.buttonQR}
          onPress={handleGerarQR}
        >
          <Text style={styles.buttonQRText}>Gere um QRCode</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonVoltar}
          onPress={handleVoltarInicio}
        >
          <Text style={styles.buttonVoltarText}>Voltar ao Início</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },
  content: {
    width: "100%",
    alignItems: "center",
  },
  codigo: {
    fontSize: 58,
    color: "#588FB3",
    fontFamily: "MontserratAlternates_700Bold",
    marginBottom: 40,
    letterSpacing: 4,
  },
  textContainer: {
    alignItems: "center",
    marginBottom: 50,
  },
  descricao: {
    fontSize: 15,
    color: "#588FB3",
    fontFamily: "Montserrat_400Regular",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 15,
  },
  destaque: {
    fontSize: 14,
    color: "#588FB3",
    fontFamily: "Montserrat_600SemiBold",
    textAlign: "center",
  },
  buttonQR: {
    backgroundColor: "#D1E17E",
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 50,
    alignItems: "center",
    marginBottom: 20,
    width: 298,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonQRText: {
    color: "#588FB3",
    fontSize: 16,
    fontFamily: "Montserrat_600SemiBold",
  },
  buttonVoltar: {
    backgroundColor: "#588FB3",
    paddingVertical: 16,
    paddingHorizontal: 60,
    borderRadius:50,
    alignItems: "center",
    width: 298,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonVoltarText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: "Montserrat_600SemiBold",
  },
});