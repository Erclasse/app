export const unstable_settings = {
  headerShown: false,
};

import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useFonts, MontserratAlternates_700Bold } from "@expo-google-fonts/montserrat-alternates";
import { Montserrat_400Regular, Montserrat_600SemiBold } from "@expo-google-fonts/montserrat";
import { Poppins_400Regular } from "@expo-google-fonts/poppins";
import { getTreinamentoById } from "../data/treinamentosData";

export default function TreinamentoDetail() {
  const { id } = useLocalSearchParams();
  const treinamentoId = parseInt(id as string);
  
  const treinamento = getTreinamentoById(treinamentoId);
  const [etapaAtual, setEtapaAtual] = useState(0);

  const [fontsLoaded] = useFonts({
    MontserratAlternates_700Bold,
    Montserrat_400Regular,
    Montserrat_600SemiBold,
    Poppins_400Regular,
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#4B779B" />
      </View>
    );
  }

  if (!treinamento) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Treinamento não encontrado</Text>
      </View>
    );
  }

  const etapa = treinamento.etapas[etapaAtual];
  const totalEtapas = treinamento.etapas.length;

  const handleProximo = () => {
    if (etapaAtual < totalEtapas - 1) {
      setEtapaAtual(etapaAtual + 1);
    } else {
      router.back();
    }
  };

  const handleAnterior = () => {
    if (etapaAtual > 0) {
      setEtapaAtual(etapaAtual - 1);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${((etapaAtual + 1) / totalEtapas) * 100}%` },
              ]}
            />
          </View>
          <Text style={styles.progressText}>
            {etapaAtual + 1} de {totalEtapas}
          </Text>
        </View>

        <View style={styles.imageContainer}>
          <Image
            source={etapa.imagem || require("../assets/images/pessoa2.png")}
            style={styles.mainImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.contentContainer}>
          <Text style={styles.etapaNumero}>Etapa {etapaAtual + 1}</Text>
          <Text style={styles.titulo}>{etapa.titulo}</Text>
          <Text style={styles.descricao}>{etapa.descricao}</Text>

          {etapa.instrucoes && etapa.instrucoes.length > 0 && (
            <View style={styles.instrucoesContainer}>
              {etapa.instrucoes.map((instrucao, index) => (
                <View key={index} style={styles.instrucaoItem}>
                  <View style={styles.bullet} />
                  <Text style={styles.instrucaoTexto}>{instrucao}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      <View style={styles.navigationContainer}>
        <TouchableOpacity
          style={[
            styles.button,
            styles.buttonAnterior,
            etapaAtual === 0 && styles.buttonDisabled,
          ]}
          onPress={handleAnterior}
          disabled={etapaAtual === 0}
        >
          <Text
            style={[
              styles.buttonText,
              styles.buttonTextAnterior,
              etapaAtual === 0 && styles.buttonTextDisabled,
            ]}
          >
            Anterior
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.buttonProximo]}
          onPress={handleProximo}
        >
          <Text style={[styles.buttonText, styles.buttonTextProximo]}>
            {etapaAtual === totalEtapas - 1 ? "Finalizar" : "Próximo"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FFFE",
  },
  scrollContent: {
    paddingBottom: 100,
  },
  progressContainer: {
    paddingHorizontal: 30,
    paddingTop: 30,
    paddingBottom: 20,
  },
  progressBar: {
    height: 8,
    backgroundColor: "#E0E0E0",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#749D9F",
    borderRadius: 4,
  },
  progressText: {
    textAlign: "center",
    marginTop: 8,
    color: "#588FB3",
    fontFamily: "Montserrat_600SemiBold",
    fontSize: 14,
  },
  imageContainer: {
    alignItems: "center",
    paddingVertical: 20,
    backgroundColor: "#FFFFFF",
    marginHorizontal: 30,
    marginVertical: 20,
    borderRadius: 20,
    shadowColor: "#ffffffff",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  mainImage: {
    width: 280,
    height: 280,
  },
  contentContainer: {
    paddingHorizontal: 30,
  },
  etapaNumero: {
    fontSize: 14,
    color: "#749D9F",
    fontFamily: "Montserrat_600SemiBold",
    marginBottom: 8,
  },
  titulo: {
    fontSize: 24,
    color: "#044950",
    fontFamily: "MontserratAlternates_700Bold",
    marginBottom: 12,
  },
  descricao: {
    fontSize: 16,
    color: "#588FB3",
    fontFamily: "Montserrat_400Regular",
    lineHeight: 24,
    marginBottom: 20,
  },
  instrucoesContainer: {
    backgroundColor: "#E3F1ED",
    borderRadius: 16,
    padding: 20,
  },
  instrucaoItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  bullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#749D9F",
    marginTop: 6,
    marginRight: 12,
  },
  instrucaoTexto: {
    flex: 1,
    fontSize: 14,
    color: "#044950",
    fontFamily: "Montserrat_400Regular",
    lineHeight: 20,
  },
  navigationContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 30,
    paddingVertical: 20,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonAnterior: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#C5E6DD",
    marginRight: 10,
  },
  buttonProximo: {
    backgroundColor: "#C5E6DD",
    marginLeft: 10,
  },
  buttonDisabled: {
    borderColor: "#E0E0E0",
  },
  buttonText: {
    fontSize: 16,
    fontFamily: "Poppins_400Regular",
  },
  buttonTextAnterior: {
    color: "#749D9F",
  },
  buttonTextProximo: {
    color: "#044950",
  },
  buttonTextDisabled: {
    color: "#CCCCCC",
  },
  errorText: {
    fontSize: 16,
    color: "#044950",
    fontFamily: "Montserrat_400Regular",
    textAlign: "center",
  },
});