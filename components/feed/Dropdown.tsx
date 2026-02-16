import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  StyleSheet,
  View,
  Text,
  Pressable,
  TouchableWithoutFeedback,
  Easing,
  Platform,
  Dimensions,
} from "react-native";
import * as NavigationBar from "expo-navigation-bar";

interface DropdownProps {
  visible: boolean;
  onClose: () => void;
  items: { label: string; onPress: () => void }[];
  isLight: boolean;
}

export default function Dropdown({
  visible,
  onClose,
  items,
  isLight,
}: DropdownProps) {
  const translateY = useRef(new Animated.Value(-20)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.96)).current;
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    async function setNavBar() {
      if (Platform.OS === "android") {
        await NavigationBar.setBackgroundColorAsync(
          isLight ? "#ffffff" : "#000000"
        );
        await NavigationBar.setButtonStyleAsync(
          isLight ? "dark" : "light"
        );
      }
    }

    if (visible) {
      setRendered(true);
      setNavBar(); // immediately lock nav bar

      Animated.parallel([
        Animated.timing(translateY, {
          toValue: 0,
          duration: 220,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 220,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: -20,
          duration: 180,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 0.96,
          duration: 180,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start(() => {
        setRendered(false);
        setNavBar(); // restore again after close
      });
    }
  }, [visible, isLight]);

  if (!rendered) return null;

  // Overlay and dropdown rendered directly in the tree, not in a Modal
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents={visible ? "auto" : "none"}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay} />
      </TouchableWithoutFeedback>
      <TouchableWithoutFeedback>
        <Animated.View
          style={[
            styles.dropdown,
            {
              backgroundColor: isLight ? "#ffffff" : "#1a1a1a",
              borderColor: isLight ? "#e5e5e5" : "rgba(255,255,255,0.2)",
              opacity,
              transform: [{ translateY }, { scale }],
            },
          ]}
        >
          {items.map((item, index) => (
            <Pressable
              key={index}
              onPress={() => {
                item.onPress();
                onClose();
              }}
              style={({ pressed }) => [
                styles.menuItem,
                pressed && { opacity: 0.6 },
              ]}
            >
              <Text
                style={[
                  styles.menuText,
                  { color: isLight ? "#000" : "#fff" },
                ]}
              >
                {item.label}
              </Text>
            </Pressable>
          ))}
        </Animated.View>
      </TouchableWithoutFeedback>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "transparent",
  },

  dropdown: {
    position: "absolute",
    right: 16,
    top: 90,
    width: 210,
    borderRadius: 14,
    borderWidth: 1,
    overflow: "hidden",
    elevation: 25,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 15,
  },

  menuItem: {
    height: 50,
    justifyContent: "center",
    paddingHorizontal: 16,
  },

  menuText: {
    fontSize: 15,
    fontWeight: "500",
  },
});
