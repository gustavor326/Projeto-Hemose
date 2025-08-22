import React, { useRef, useState, useEffect } from "react";
import { View, Animated, Pressable, StyleSheet } from "react-native";
import { Stack } from "expo-router";
import HamburgerButton from "../components/HamburgerButton";
import { Sidebar, SIDEBAR_WIDTH } from "../components/Sidebar";

export default function RootLayout() {
  const [open, setOpen] = useState(false);
  const x = useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;

  useEffect(() => {
    Animated.timing(x, {
      toValue: open ? 0 : -SIDEBAR_WIDTH,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [open, x]);

  return (
    <View style={{ flex: 1 }}>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#720808" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "600" },
          headerLeft: () => (
            <HamburgerButton onPress={() => setOpen((v) => !v)} />
          ),
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen
          name="home/index"
          options={{ title: "Início", headerBackVisible: false, gestureEnabled: false }}
        />
        <Stack.Screen name="profile/index" options={{ title: "Perfil" }} />
      </Stack>

      {open && (
        <Pressable
          style={styles.overlay}
          onPress={() => setOpen(false)}
          pointerEvents="auto"
        />
      )}

      {/* 3) Sidebar por cima de tudo */}
      <Sidebar
        x={x}
        onClose={() => setOpen(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
    zIndex: 998,           // garante que o overlay fica acima do Stack
  },
});
