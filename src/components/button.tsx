import { ReactNode } from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

type ButtonProps = {
  title: string;
  onPress: () => void;
  variant: "water" | "primary";
  icon?: ReactNode;
};

export default function Button({ title, onPress, variant, icon }: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.base, { backgroundColor: colors[variant] }]}
    >
      {icon}
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  text: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
