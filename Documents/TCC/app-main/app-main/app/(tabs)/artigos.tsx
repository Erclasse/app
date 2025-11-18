import React from "react";
import CategoryScreen from "../../components/CategoryScreen";

export default function ArtigosScreen() {
  return (
    <CategoryScreen
      title="Artigos"
      searchQuery="ergonomia OR postura OR saúde ocupacional OR mobiliário OR ergonomia escolar OR ergonomia trabalho OR coluna"
      icon="file-document-outline"
    />
  );
}
