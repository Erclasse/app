import React from "react";
import { View, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import Animated, { useSharedValue, withSpring, useAnimatedStyle } from "react-native-reanimated";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const { width } = Dimensions.get("window");
const tab_icons = [
  "book-open-page-variant", //"school"
  "format-list-bulleted",
  "home-variant",
  "poll",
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
    translateX.value = withSpring(
      getTabCenter(state.index),
      {
        stiffness: 200,    
        damping: 20,       
        mass: 0.7,         
        overshootClamping: true,  
      }
    );
  }, [state.index]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View style={styles.wrapper}>
      <Animated.View style={[styles.blueCircle, animatedStyle]} />
      <Animated.View style={[styles.whiteCircle, animatedStyle]}>
        <Icon name={tab_icons[state.index]} size={30} color="#588FB3" />
      </Animated.View>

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
                  <Icon name={tab_icons[index]} size={30} color="#FFF" />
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
    height: 60,
    position: "relative",
    justifyContent: "center",
  },
  bar: {
    height: 70,
    backgroundColor: "#588FB3",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#183357ff",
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
    marginTop: -6,
  },
  blueCircle: {
    position: "absolute",
    top: -30,
    width: 80,
    height: 80,
    borderRadius: 45,
    backgroundColor: "#588FB3",
    marginLeft: -32,
    zIndex: 90,
  },
  whiteCircle: {
    position: "absolute",
    top: -14,
    width: 48,
    height: 48,
    borderRadius: 27.5,
    backgroundColor: "#FFF",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: -15,
    zIndex: 100,
  },
});
