import { View, StyleProp, ViewStyle, StyleSheet } from "react-native";
import { ReactNode } from "react";
import { colors } from "../theme/colors";

type CardProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

export default function Card({ children, style }: CardProps) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    padding: 16,
    gap: 12,
    backgroundColor: colors.waterLight,
  },
});
