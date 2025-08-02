import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import "react-native-reanimated";
import "../global.css";

import { useColorScheme } from "@/hooks/useColorScheme";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
    BarlowBlack: require("../assets/fonts/Barlow-Black.ttf"),
    BarlowBold: require("../assets/fonts/Barlow-Bold.ttf"),
    BarlowMedium: require("../assets/fonts/Barlow-Medium.ttf"),
    BarlowRegular: require("../assets/fonts/Barlow-Regular.ttf"),
    BarlowSemibold: require("../assets/fonts/Barlow-SemiBold.ttf"),
  });

  const [isFirstLunch, setIsFirstLunch] = useState<boolean | null>(null);

  useEffect(() => {
    AsyncStorage.getItem("isFirstLunch")
      .then((value) => {
        if (value === null) {
          setIsFirstLunch(true);
          return AsyncStorage.setItem("isFirstLunch", "false");
        }
        setIsFirstLunch(false);
      })
      .catch((err) => console.error("Error checking AsyncStorage:", err));
  }, []);

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded || isFirstLunch === null) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === "light" ? DarkTheme : DefaultTheme}>
      <Stack
        screenOptions={{ headerShown: false }}
        initialRouteName={isFirstLunch ? "index" : "(tabs)"}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" options={{ headerShown: false }} />
      </Stack>
    </ThemeProvider>
  );
}
