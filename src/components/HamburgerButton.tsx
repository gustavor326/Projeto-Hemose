import React from "react";
import { Pressable } from "react-native";
import { Menu } from "lucide-react-native";

type Props = { onPress: () => void };

export default function HamburgerButton({ onPress }: Props) {
  return (
    <Pressable onPress={onPress} style={{ paddingHorizontal: 12 }}>
      <Menu size={24} color="#fff" />
    </Pressable>
  );
}
