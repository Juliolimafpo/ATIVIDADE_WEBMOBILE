import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../theme/colors";

export default function Home() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.brand}>Emdia</Text>
          <Text style={styles.date}>Ter, 18 Nov</Text>
        </View>
        <Text style={styles.headerTitle}>Olá, Marina ☀</Text>
        <Text style={styles.subtitle}>Um cuidade de cada vez</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 24,
    gap: 18,
  },
  header: {
    gap: 5,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  brand: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 16,
  },
  date: {
    color: colors.textSecondary,
    lineHeight: 16,
    fontSize: 16,
    fontWeight: "500",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "600",
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: "400",
  },
});
