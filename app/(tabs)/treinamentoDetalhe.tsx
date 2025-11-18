import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function treinamentoDetalhe({ route }: any) {
  const { id } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Treinamento #{id}</Text>
      <Text style={styles.text}>
        Aqui você pode exibir o conteúdo completo do treinamento selecionado,
        com texto, imagens e vídeos, conforme desejar.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#3A7CA5",
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: "#555",
  },
});