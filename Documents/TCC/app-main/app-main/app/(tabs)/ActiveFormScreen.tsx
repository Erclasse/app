import React, { useState } from "react";
import {Poppins_400Regular,Poppins_500Medium,Poppins_600SemiBold, Poppins_700Bold,} from "@expo-google-fonts/poppins";
import {useFonts,MontserratAlternates_400Regular,MontserratAlternates_600SemiBold,MontserratAlternates_700Bold,} from "@expo-google-fonts/montserrat-alternates";
import {Montserrat_400Regular,Montserrat_600SemiBold,Montserrat_700Bold,} from "@expo-google-fonts/montserrat";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import * as Progress from "react-native-progress";
import Entypo from '@expo/vector-icons/Entypo';


export default function ActiveFormScreen() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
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

  const questions = [
    {
      id: 1,
      category: "Postura",
      text: "Durante seu trabalho, você mantém uma postura confortável e adequada?",
    },
    {
      id: 2,
      category: "Ambiente",
      text: "A iluminação do seu ambiente de trabalho é adequada para suas atividades?",
    },
    {
      id: 3,
      category: "Equipamentos",
      text: "Os equipamentos que você utiliza são ajustáveis conforme sua necessidade?",
    },
    {
      id: 4,
      category: "Pausas",
      text: "Você realiza pausas regulares para descanso durante o expediente?",
    },
    {
      id: 5,
      category: "Conforto",
      text: "Você sente algum  físico durante o tradesconísico durante o tradesconísico durante o tradesconísico durante o tradesconísico durante o tradesconísico durante o tradesconísico durante o tradesconísico durante o tradesconísico durante o tradesconfortobalho? Você sente algum desconforto físico durante o trabalho? Você sente algum desconforto físico durante o trabalho? Você sente algum desconforto físico durante o trabalho? Você sente algum desconforto físico durante o trabalho? Você sente algum desconforto físico durante o trabalho?",
    },
  ];

  const options = ["Muito bom", "Bom", "Regular", "Ruim", "Muito ruim"];
  const progress = (currentQuestion + 1) / questions.length;
  const current = questions[currentQuestion];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.logoutIcon} onPress={() => router.push("/(tabs)/formulario")}>
          <Entypo name="chevron-left" size={35} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Questionário Ergonômico</Text>
      </View>
      <Progress.Bar
        progress={progress}
        width={null}
        color="#D1E17E"
        unfilledColor="#E3F1ED"
        borderWidth={0}
        height={20}
        borderRadius={20}
        style={{ marginTop: 25, marginBottom: -7, marginHorizontal: 42}}
      />
      <View style={styles.cardContainer}>
        <View style={styles.card}>
          <Text style={styles.questionCount}>
            Questão {currentQuestion + 1}/{questions.length}
          </Text>
          <Text style={styles.category}>{current.category}</Text>
          <ScrollView
            showsVerticalScrollIndicator={true}
            style={styles.scrollArea}
            contentContainerStyle={{ paddingBottom: 10 }}
          >
            <Text style={styles.questionText}>{current.text}</Text>

            <FlatList
              data={options}
              keyExtractor={(item) => item}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.option,
                    answers[currentQuestion] === item && styles.selectedOption,
                  ]}
                  onPress={() =>
                    setAnswers({ ...answers, [currentQuestion]: item })
                  }
                >
                  <Text
                    style={[
                      styles.optionText,
                      answers[currentQuestion] === item && styles.selectedText,
                    ]}
                  >
                    {item}
                  </Text>
                  <View
                    style={[
                      styles.radioOuter,
                      answers[currentQuestion] === item &&
                        styles.radioOuterSelected,
                    ]}
                  >
                    {answers[currentQuestion] === item && (
                      <View style={styles.radioInner} />
                    )}
                  </View>
                </TouchableOpacity>
              )}
            />
          </ScrollView>
        </View>
      </View>
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.footerButton, styles.prevButton]}
          onPress={() =>
            setCurrentQuestion((prev) => (prev > 0 ? prev - 1 : prev))
          }
        >
          <Text style={styles.footerButtonText}>Anterior</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.footerButton, styles.nextButton]}
          onPress={() =>
            setCurrentQuestion((prev) =>
              prev < questions.length - 1 ? prev + 1 : prev
            )
          }
        >
          <Text style={styles.footerButtonText}>Próxima</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#588fb3",
    paddingTop: 95,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 30,
  },
  logoutIcon: {
    position: "absolute",
    left: 30,
    top: -15,

  },
  headerTitle: {
    fontSize: 19,
    marginTop: 35,
    color: "#fff",
    marginLeft: 10,
    fontFamily: "MontserratAlternates_700Bold",
  },
  cardContainer: {
    flex: 1,
    marginHorizontal: 40,
    marginTop: 30,
    marginBottom: 30,
  },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 23,
    shadowColor: "#275459",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
  },
  scrollArea: {
    maxHeight: 450, // altura fixa da área de rolagem
  },
  questionCount: {
    fontSize: 12,
    color: "#7C8B94",
    marginBottom: 6,
    fontFamily: "Poppins_400Regular",

  },
  category: {
    fontSize: 18,
    color: "#588fb3",
    fontWeight: "600",
    marginBottom: 5,
    fontFamily: "Montserrat_600SemiBold",
  },
  questionText: {
    fontSize: 12,
    color: "#275459",
    marginBottom: 20,
    fontFamily: "Poppins_500Medium",
  },
  option: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E3F1ED",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  selectedOption: {
    borderColor: "#588fb3",
    backgroundColor: "#E5F3F5",
  },
  optionText: {
    fontSize: 12,
    color: "#275459",
    fontFamily: "Poppins_400Regular",
  },
  selectedText: {
    color: "#588fb3",
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#E3F1ED",
    alignItems: "center",
    justifyContent: "center",
  },
  radioOuterSelected: {
    borderColor: "#588fb3",
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#588fb3",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 10,
    marginBottom: 20,
  },
  footerButton: {
    flex: 1,
    marginHorizontal: 30,
    borderRadius: 12,
    alignItems: "center",
    paddingVertical: 12,
    shadowColor: "#275459",
    shadowOpacity: 0.15,
    shadowOffset: { width: 3, height: 3 },
    shadowRadius: 4,
    marginTop: -13,
  },
  prevButton: {
    backgroundColor: "#C5E6DD",
  },
  nextButton: {
    backgroundColor: "#D1E17E",
  },
  footerButtonText: {
    color: "#275459",
    fontWeight: "700",
    fontSize: 18,
    fontFamily: "Poppins_400Regular",
  },
});
