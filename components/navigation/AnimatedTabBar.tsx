import React from "react";
import { View, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import Animated, { useSharedValue, withSpring, useAnimatedStyle } from "react-native-reanimated";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const { width } = Dimensions.get("window");

const tab_icons = [
  "book-open-page-variant",
  "format-list-bulleted",
  "home",
  "chart-bar",
  "cog",
];

const icon_spacing = 70;
const num_tabs = tab_icons.length;

const AnimatedTabBar = ({ state, navigation }: BottomTabBarProps) => {
  const getTabCenter = (index: number) => {
    const totalWidth = (num_tabs - 1) * icon_spacing;
    const startX = (width - totalWidth) / 2.5;
    return startX + (index * icon_spacing);
  };

  const translateX = useSharedValue(getTabCenter(state.index));

  React.useEffect(() => {
    translateX.value = withSpring(getTabCenter(state.index), { 
      damping: 150, 
      stiffness: 300 
    });
  }, [state.index]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View style={styles.wrapper}>
      {/* círculo azul de fundo */}
      <Animated.View style={[styles.blueCircle, animatedStyle]} />
      
      {/* círculo branco com ícone */}
      <Animated.View style={[styles.whiteCircle, animatedStyle]}>
        <Icon name={tab_icons[state.index]} size={40} color="#588FB3" />
      </Animated.View>

      {/* barra com abas */}
      <View style={styles.bar}>
        <View style={styles.tabsContainer}>
          {state.routes.map((route, index) => {
            const isFocused = state.index === index;

            const onPress = () => {
              const event = navigation.emit({
                type: "tabPress",
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            return (
              <TouchableOpacity
                key={route.key}
                onPress={onPress}
                style={[styles.tab, { left: getTabCenter(index) }]}
                activeOpacity={0.8}
              >
                {!isFocused && (
                  <Icon name={tab_icons[index]} size={40} color="#FFF" />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
};

export default AnimatedTabBar;

const styles = StyleSheet.create({
  wrapper: {
    height: 70,
    position: "relative",
    justifyContent: "center",
  },
  bar: {
    height: 70,
    backgroundColor: "#588FB3",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
  },
  tabsContainer: {
    width: "100%",
    height: "100%",
    position: "relative",
  },
  tab: {
    position: "absolute",
    width: 50,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: -13,
  },
  blueCircle: {
    position: "absolute",
    top: -42,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#588FB3",
    marginLeft: -32,
    zIndex: 90,
  },
  whiteCircle: {
    position: "absolute",
    top: -24,
    width: 55,
    height: 55,
    borderRadius: 27.5,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: -14,
    zIndex: 100,
  },
});