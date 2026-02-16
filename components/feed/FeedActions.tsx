import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";
import { useAppTheme } from "../../context/ThemeContext";

export function FeedActions() {
  const { theme } = useAppTheme();
  const isLight = theme === "light";
  const iconColor = isLight ? "#444" : "#d9d9d9";

  return (
    <View style={styles.actions}>
      <TouchableOpacity style={styles.iconBtn}>
        <Ionicons name="heart-outline" size={20} color={iconColor} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.iconBtn}>
        <Ionicons name="chatbubble-outline" size={20} color={iconColor} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.iconBtn}>
        <Ionicons name="repeat-outline" size={20} color={iconColor} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.iconBtn}>
        <Feather name="send" size={20} color={iconColor} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
  },

  iconBtn: {
    marginRight: 22,
  },
});
