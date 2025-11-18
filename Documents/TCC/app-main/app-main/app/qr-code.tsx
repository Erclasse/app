import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useFonts, MontserratAlternates_700Bold } from "@expo-google-fonts/montserrat-alternates";
import { Montserrat_400Regular, Montserrat_600SemiBold } from "@expo-google-fonts/montserrat";
import QRCode from 'react-native-qrcode-svg';

export default function QRCodeScreen() {
  const params = useLocalSearchParams();
  const codigo = params.codigo as string;
  const escola = params.escola as string;

  const [fontsLoaded] = useFonts({
    MontserratAlternates_700Bold,
    Montserrat_400Regular,
    Montserrat_600SemiBold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const handleVoltarInicio = () => {
    router.replace("/welcome");
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.qrContainer}>
          
          <View style={styles.logoCircle}>
            <Image
              source={require("../assets/images/logo2.png")}
              style={styles.logo}
            />
          </View>
          <View style={styles.qrWrapper}>
            <QRCode value={codigo} size={220} backgroundColor="transparent" />
          </View>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.descricao}>
            Use este QRCode para compartilhar{"\n"}
            o código da sua escola.
          </Text>
          <Text style={styles.destaque}>SEU CÓDIGO É ÚNICO!</Text>
        </View>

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
  qrContainer: {
    alignItems: "center",
    marginBottom: 40,
    position: "relative",
  },
  logoCircle: {
    width: 100,
    height: 100,
    backgroundColor: "#E3F1ED",
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: -40,
    zIndex: 10,
  },
  logo: {
    width: 45,
    height: 45,
    resizeMode: "contain",
  },
  qrWrapper: {
    backgroundColor: "#E3F1ED",
    padding: 30,
    paddingTop: 60,
    borderRadius: 20,
    alignItems: "center",
  },
  textContainer: {
    alignItems: "center",
    marginBottom: 50,
  },
  descricao: {
    fontSize: 15,
    color: "#6B8E9E",
    fontFamily: "Montserrat_400Regular",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 15,
  },
  destaque: {
    fontSize: 14,
    color: "#5B9AAE",
    fontFamily: "Montserrat_600SemiBold",
    textAlign: "center",
  },
  buttonVoltar: {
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
  buttonVoltarText: {
    color: "#5B9AAE",
    fontSize: 16,
    fontFamily: "Montserrat_600SemiBold",
  },
});
