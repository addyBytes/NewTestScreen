import React, { useEffect, useRef } from "react";
import {
  View,
  Pressable,
  StyleSheet,
  Animated,
  Dimensions,
  Text,
} from "react-native";
import { Tabs, useRouter, useSegments } from "expo-router";
import { Ionicons, Feather } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAppTheme } from "../../context/ThemeContext";
import * as NavigationBar from "expo-navigation-bar";

const { width } = Dimensions.get("window");

/* ===== CONSTANTS (UNCHANGED) ===== */

const BAR_WIDTH = width * 0.72;
const BAR_HEIGHT = 60;
const ICON_SPACE = BAR_WIDTH / 4;
const PILL_WIDTH = ICON_SPACE - 12;
const SIDE_MARGIN = 18;

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { display: "none" },
      }}
      tabBar={() => <CustomTabBar />}
    />
  );
}

function CustomTabBar() {
  const { theme } = useAppTheme();
  const router = useRouter();
  const segments = useSegments();
  const insets = useSafeAreaInsets();

  const isDark = theme === "dark";

  const active = segments.length <= 1 ? "index" : segments[segments.length - 1];

  const translateX = useRef(new Animated.Value(0)).current;

  const getIndex = () => {
    if (active === "search") return 1;
    if (active === "messages") return 2;
    if (active === "profile") return 3;
    return 0;
  };

  useEffect(() => {
    Animated.spring(translateX, {
      toValue: getIndex() * ICON_SPACE + 6,
      useNativeDriver: true,
      friction: 7,
    }).start();
  }, [active]);

  const bottomPosition = 12 + insets.bottom;

  /* ===== COLORS ONLY CHANGE ===== */

  const gradientColors = isDark
    ? [
        // fully dark at very bottom (nav area)
        "rgba(0,0,0,0)",
        "rgba(0,0,0,0.1)",
        // "rgba(0,0,0,0.6)",
        "rgba(0, 0, 0, 0.85)",
        "rgba(0,0,0,1)", // transparent near tab bar
      ]
    : [
        // solid white at very bottom (nav keys visible)
        "rgba(255,255,255,0)",
        "rgba(255,255,255,0.2)",
        "rgba(255, 255, 255, 0.51)",
        "rgba(255,255,255,0.9)",
        "#ffffff", // transparent near tab bar
      ];

  const glassBg = isDark ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.6)";

  // Outer border should use the blue highlight color per design
  const borderColor = "#35B9E9";

  const textInactive = isDark ? "#ffffff" : "#000000";

  useEffect(() => {
    async function setNavBar() {
      if (isDark) {
        await NavigationBar.setBackgroundColorAsync("#000000");
        await NavigationBar.setButtonStyleAsync("light"); // white icons
      } else {
        await NavigationBar.setBackgroundColorAsync("#ffffff");
        await NavigationBar.setButtonStyleAsync("dark"); // black icons
      }
    }

    setNavBar();
  }, [isDark]);

  return (
    <>
      {/* ===== GRADIENT (SAME HEIGHT / DESIGN) ===== */}
      <LinearGradient
        colors={gradientColors}
        style={[styles.bottomGradient, { height: 250 + insets.bottom }]}
        pointerEvents="none"
      />

      {/* ===== MAIN GLASS BAR (UNCHANGED LAYOUT) ===== */}
      <View style={[styles.wrapper, { bottom: bottomPosition }]}>
        <BlurView
          intensity={40}
          tint={isDark ? "dark" : "light"}
          // tint="light"
          style={[styles.glassBar, { backgroundColor: glassBg }]}
        >
          <View style={[styles.outerBorder, { borderColor }]} />

          <Animated.View
            style={[styles.selector, { transform: [{ translateX }] }]}
          >
            <BlurView
              intensity={20}
              // tint={isDark ? "light" : "dark"}   // inverted blur
              tint="light"
              style={styles.selectorBlur}
            />

            {/* Blue Glow Overlay */}
            <View style={styles.activeBlueOverlay} />
          </Animated.View>

          {renderTab("home", "Home", "index")}
          {renderTab("search", "Search", "search")}
          {renderTab("message-circle", "Messages", "messages", true)}
          {renderTab("person-outline", "Profile", "profile")}
        </BlurView>
      </View>

      {/* ===== AI BUTTON (UNCHANGED DESIGN) ===== */}
      <Pressable
        onPress={() => router.push("/infi-ai")}
        style={[
          styles.aiWrapper,
          { bottom: bottomPosition, right: SIDE_MARGIN },
        ]}
      >
        <BlurView
          intensity={35}
          tint={isDark ? "dark" : "light"}
          style={[styles.aiGlass, { backgroundColor: glassBg }]}
        >
          <View style={[styles.aiBorder, { borderColor }]} />
          <View style={styles.aiGlow} />

          <Ionicons name="sparkles" size={22} color="#35B9E9" />
          <Text style={styles.aiText}>InfiAI</Text>
        </BlurView>
      </Pressable>
    </>
  );

  /* ===== TAB RENDER FUNCTION (UNCHANGED STRUCTURE) ===== */

  function renderTab(
    icon: any,
    label: string,
    route: string,
    feather?: boolean,
  ) {
    const isActive = active === route;

    const color = isActive ? "#35B9E9" : textInactive;

    return (
      <Pressable
        onPress={() => router.replace(route === "index" ? "/" : `/${route}`)}
        style={styles.iconWrapper}
      >
        {feather ? (
          <Feather name={icon} size={20} color={color} />
        ) : (
          <Ionicons name={icon} size={20} color={color} />
        )}

        <Text style={[styles.label, { color }]}>{label}</Text>
      </Pressable>
    );
  }
}

/* ===== STYLES (NO DESIGN CHANGES) ===== */

const styles = StyleSheet.create({
  bottomGradient: {
    position: "absolute",
    bottom: 0,
    width: "100%",
  },

  wrapper: {
    position: "absolute",
    left: SIDE_MARGIN,
  },

  glassBar: {
    width: BAR_WIDTH,
    height: BAR_HEIGHT,
    borderRadius: 32,
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
  },

  outerBorder: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: "#35B9E9",
  },

  activeBlueOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 24,
    backgroundColor: "rgba(53, 185, 233, 0.15)", // #35B9E9 soft glow
    // borderWidth: 1,
    borderColor: "#35B9E9",
  },

  selector: {
    position: "absolute",
    left: 0,
    width: PILL_WIDTH,
    height: BAR_HEIGHT - 10,
    borderRadius: 24,
    overflow: "hidden",
  },

  selectorBlur: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 24,
  },

  selectorBorder: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 24,
    // borderWidth: 1,
  },

  iconWrapper: {
    width: ICON_SPACE,
    alignItems: "center",
    justifyContent: "center",
  },

  label: {
    fontSize: 11,
    marginTop: 2,
  },

  aiWrapper: {
    position: "absolute",
  },

  aiGlass: {
    width: BAR_HEIGHT,
    height: BAR_HEIGHT,
    borderRadius: BAR_HEIGHT / 2,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  aiBorder: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: BAR_HEIGHT / 2,
    borderWidth: 1,
  },

  aiGlow: {
    position: "absolute",
    width: BAR_HEIGHT,
    height: BAR_HEIGHT,
    borderRadius: BAR_HEIGHT / 2,
    shadowColor: "#35B9E9",
    shadowOpacity: 1,
    shadowRadius: 250,
  },

  aiText: {
    fontSize: 11,
    marginTop: 2,
    fontWeight: "500",
    color: "#35B9E9",
  },
});
