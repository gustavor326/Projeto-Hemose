import React from "react";
import { Animated, StyleSheet, View, Text, Pressable } from "react-native";
import { router, usePathname } from "expo-router";

const SIDEBAR_WIDTH = 250;

type Props = {
  x: Animated.Value;
  onClose: () => void;
};

export function Sidebar({ x, onClose }: Props) {
  const pathname = usePathname();
  return (
    <Animated.View style={[styles.drawer, { transform: [{ translateX: x }] }]}>
      <Text style={styles.logo}>HEMOSE</Text>
      <View style={styles.options}>
        <Pressable
          style={[styles.item, pathname === "/home" && styles.activeItem]}
          onPress={() => {
            router.push("/home");
          }}
        >
          <Text style={styles.itemText}>Home</Text>
        </Pressable>

        <Pressable
          style={[styles.item, pathname === "/profile" && styles.activeItem]}
          onPress={() => {
            router.push("/profile");
          }}
        >
          <Text style={styles.itemText}>Perfil</Text>
        </Pressable>
      </View>
    </Animated.View>
  );
}

export const styles = StyleSheet.create({
  drawer: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: SIDEBAR_WIDTH,
    backgroundColor: "#423E3E",
    paddingTop: 120,
    paddingHorizontal: 10,
    elevation: 12,
    gap: 20,
    borderRadius:30,
    zIndex: 999,
  },
  logo: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 16,
    color: "#ffffffff",
  },
  options:{
    flex:1,
    gap:15
  },
  item: {
    paddingVertical: 14,
    borderBottomColor: "#fff",
    padding: 10,
    height: 50,
  },
  itemText: { fontSize: 16, color: "#fff" },
  activeItem: {
    backgroundColor: "#D32F2F",
    borderRadius: 10,
  },
});

export { SIDEBAR_WIDTH };
