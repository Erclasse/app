import React from "react";
import CategoryScreen from "../../components/CategoryScreen";

export default function CuriosidadesScreen() {
  return (
    <CategoryScreen
      title="Curiosidades"
      searchQuery="postura OR ergonomia OR saúde escolar OR bem estar OR saúde mental OR estudo OR alunos"
      icon="head-lightbulb-outline"
    />
  );
}
