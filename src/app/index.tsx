import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../theme/colors";
import Card from "../components/Card";
import { Droplet, Plus, Check } from "lucide-react-native";
import Button from "../components/button";
import { useState } from "react";
import MedicineCard from "../components/medicineCard";



export default function Home() {
  const [status, setStatus] = useState<"pending" | "taken">("pending");
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.brand}>Emdia</Text>
          <Text style={styles.date}>Ter, 18 Nov</Text>
        </View>
        <Text style={styles.Title}>Olá, Marina ☀</Text>
        <Text style={styles.subtitle}>Um cuidade de cada vez</Text>
      </View>

      <Card>
        <View style={styles.cardTitle}>
          <Droplet size={22} color="#2B74C4" />
          <Text style={styles.textWater}>Água de hoje</Text>
        </View>
        <View style={styles.cardBody}>
          <Text style={styles.textAmount}>1.200 </Text>
          <Text style={styles.textLimit}>/</Text>
          <Text style={styles.textLimit}> 2000</Text>
        </View>
        <Text style={styles.textProgress}>60% da meta • faltam 800ml</Text>
        <Button title="Registrar Agua" onPress={() => {}} variant="water" />
      </Card>
      <MedicineCard
        variant={status}
        name="Losartana"
        dose="50 mg · 1 comprimido"
        time="14:00"
        onTake={() => setStatus("taken")}
      />
      <View style={styles.note}>
        <Check size={20} color={colors.textSecondary} />
        <Text style={styles.noteText}>
          Metas e horários informados por você.{"\n"}Seus registros, todos em um
          só lugar.
        </Text>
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
  Title: {
    fontSize: 28,
    fontWeight: "600",
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: "400",
  },
  cardTitle: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  cardBody: {
    gap: 5,
    flexDirection: "row",
    alignItems: "baseline",
  },
  textWater: {
    fontSize: 15,
    lineHeight: 16,
    fontWeight: "600",
    color: colors.water,
  },
  textAmount: {
    fontSize: 30,
    fontWeight: "600",
    lineHeight: 30,
    color: colors.water,
  },
  textLimit: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.water,
  },
  textProgress: {
    fontSize: 14,
    fontWeight: "400",
    color: colors.textSecondary,
  },
  note: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  noteText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
    color: colors.textSecondary,
  },
});
