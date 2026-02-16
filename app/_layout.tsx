import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ThemeProviderCustom, useAppTheme } from "../context/ThemeContext";
import React from "react";

function InnerLayout() {
  const { theme } = useAppTheme();

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}> 
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="modal"
          options={{ presentation: "modal", title: "Modal" }}
        />
      </Stack>

      <StatusBar style={theme === "dark" ? "light" : "dark"} />
    </>
  );
}

export default function RootLayout() {
  return (
    <ThemeProviderCustom>
      <InnerLayout />
    </ThemeProviderCustom>
  );
}
