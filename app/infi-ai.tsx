import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  StatusBar,
  Platform,
  KeyboardAvoidingView,
} from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

export default function InfiAI() {
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />

      {/* Background Gradient */}
      <LinearGradient
        colors={["#363636", "#212020", "#0e0d0d"]}
        style={StyleSheet.absoluteFill}
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* Top Buttons */}
        <View
          style={[
            styles.topButtons,
            { paddingTop: Platform.OS === "android" ? insets.top : 0 },
          ]}
        >
          <Pressable style={styles.circleBtn}>
            <BlurView intensity={40} tint="dark" style={styles.blurFill}>
              <Ionicons name="refresh" size={18} color="#fff" />
            </BlurView>
          </Pressable>

          <Pressable style={styles.circleBtn}>
            <BlurView intensity={40} tint="dark" style={styles.blurFill}>
              <Feather name="external-link" size={18} color="#fff" />
            </BlurView>
          </Pressable>
        </View>

        {/* Bottom Content */}
        <View
          style={[
            styles.bottomLeftWrapper,
            { paddingBottom: insets.bottom + 20 },
          ]}
        >
          <View style={styles.contentBox}>
            <LinearGradient
              colors={["#6A5BFF", "#FF5BA6"]}
              style={styles.avatar}
            />

            <Text style={styles.title}>
              How can I help you today?
            </Text>

            <View style={styles.suggestionRow}>
              <Ionicons name="search" size={16} color="#ccc" />
              <Text style={styles.suggestionText}>
                Search for anything
              </Text>
            </View>

            <View style={styles.suggestionRow}>
              <Ionicons name="sparkles" size={16} color="#ccc" />
              <Text style={styles.suggestionText}>
                Brainstorm writing ideas
              </Text>
            </View>

            <View style={styles.suggestionRow}>
              <Ionicons name="create-outline" size={16} color="#ccc" />
              <Text style={styles.suggestionText}>
                Draft a project plan
              </Text>
            </View>
          </View>

          {/* Glass Input */}
          <BlurView intensity={60} tint="dark" style={styles.inputBar}>
            <TextInput
              placeholder="Ask InfiAI anything..."
              placeholderTextColor="#aaa"
              style={styles.input}
            />
            <Ionicons name="mic-outline" size={20} color="#aaa" />
          </BlurView>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  topButtons: {
    position: "absolute",
    left: 20,
    right: 20,
    top: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  circleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: "hidden",
  },

  blurFill: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
  },

  bottomLeftWrapper: {
    flex: 1,
    justifyContent: "flex-end",
    paddingHorizontal: 24,
  },

  contentBox: {
    marginBottom: 28,
  },

  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginBottom: 18,
  },

  title: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 16,
  },

  suggestionRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  suggestionText: {
    color: "#cccccc",
    fontSize: 15,
    marginLeft: 10,
  },

  inputBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 30,
    overflow: "hidden",
    backgroundColor: "rgba(255,255,255,0.08)",
  },

  input: {
    flex: 1,
    color: "#fff",
    fontSize: 15,
  },
});
