import React from "react";
import { TouchableOpacity, Text, View, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";

interface Props {
  label: string;
  icon: any;
  onPress: () => void;
  color?: string;
}

export default function CategoryButton({ label, icon, onPress, color = "#E8F1F5" }: Props) {
  return (
    <TouchableOpacity style={[styles.button, { backgroundColor: color }]} onPress={onPress}>
      <View style={styles.iconContainer}>
        <Feather name={icon} size={28} color="#3A7CA5" />
      </View>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: "48%",
    height: 100,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 8,
    elevation: 3,
  },
  iconContainer: {
    marginBottom: 6,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#3A7CA5",
  },
});