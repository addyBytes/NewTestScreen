import React, { useState, useRef } from "react";
import {
  View,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAppTheme } from "../../context/ThemeContext";
import { useRouter } from "expo-router";
import Dropdown from "../../components/feed/Dropdown";

export function FeedHeader() {
  const { theme, toggleTheme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const isLight = theme === "light";
  const bg = isLight ? "#f2f4f6" : "#0d0d0f";
  const iconColor = isLight ? "#222" : "#e5e5e5";

  const [menuOpen, setMenuOpen] = useState(false);
  const [anchor, setAnchor] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);
  const ellipsisRef = useRef<any>(null);

  const navigate = () => {
    router.push("/hi");
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: bg,
          paddingTop: Platform.OS === "android" ? insets.top : 0,
        },
      ]}
    >
      <StatusBar
        barStyle={isLight ? "dark-content" : "light-content"}
        backgroundColor={bg}
      />

      <View style={styles.header}>
        <View style={styles.leftGroup}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="menu-outline" size={26} color={iconColor} />
          </TouchableOpacity>

          <TouchableOpacity onPress={toggleTheme} style={styles.iconButton}>
            <Ionicons
              name={isLight ? "moon-outline" : "sunny-outline"}
              size={22}
              color={iconColor}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.rightGroup}>
          <TouchableOpacity style={[styles.iconButton, { marginRight: 6 }]}>
            <Ionicons name="search-outline" size={24} color={iconColor} />
          </TouchableOpacity>

          <TouchableOpacity
            ref={ellipsisRef}
            onPress={() => {
              // measure the icon position on screen and open the menu anchored to it
              ellipsisRef.current?.measureInWindow(
                (x: number, y: number, w: number, h: number) => {
                  setAnchor({ x, y, width: w, height: h });
                  setMenuOpen(true);
                },
              );
            }}
            style={styles.iconButton}
          >
            <Ionicons name="ellipsis-vertical" size={22} color={iconColor} />
          </TouchableOpacity>
        </View>
      </View>

      <Dropdown
        visible={menuOpen}
        onClose={() => setMenuOpen(false)}
        isLight={isLight}
        anchor={anchor}
        items={[
          { label: "Profile", onPress: navigate },
          { label: "Settings", onPress: navigate },
          { label: "Saved Posts", onPress: navigate },
          { label: "Notifications", onPress: navigate },
          { label: "Help & Support", onPress: navigate },
          { label: "Logout", onPress: navigate },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingBottom: 10,
    zIndex: 100,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
  },

  leftGroup: {
    flexDirection: "row",
    alignItems: "center",
  },

  rightGroup: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconButton: {
    padding: 8,
  },
});
