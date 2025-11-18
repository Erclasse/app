import React from "react";
import CategoryScreen from "../../components/CategoryScreen";

export default function EquipamentosScreen() {
  return (
    <CategoryScreen
      title="Equipamentos"
      searchQuery="ergonomia OR equipamentos OR cadeira OR escritório OR postura OR mobiliário"
      icon="head-lightbulb-outline"
    />
  );
}