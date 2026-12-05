import { View, Text, StyleSheet } from "react-native";
import { Pill, Check } from "lucide-react-native";
import { colors } from "../theme/colors";
import Card from "./Card";
import Button from "./button";

type Variant = "pending" | "taken";

type MedicineCardProps = {
  variant: Variant;
  name: string;
  dose: string;
  time: string;
  onTake: () => void;
};

const variants: Record<
  Variant,
  { label: string; accent: string; badgeBg: string }
> = {
  pending: { label: "Pendente", accent: colors.primary, badgeBg: "#EEF2F4" },
  taken: { label: "Tomado", accent: "#6B7C85", badgeBg: "#E6F4F1" },
};

export default function MedicineCard({
  variant,
  name,
  dose,
  time,
  onTake,
}: MedicineCardProps) {
  const v = variants[variant];

  return (
    <Card style={styles.card}>
      <View style={styles.row}>
        <View style={styles.icon}>
          <Pill size={22} color={v.accent} />
        </View>

        <View style={styles.info}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.dose}>{dose}</Text>
          <Text style={[styles.time, { color: v.accent }]}>{time}</Text>
        </View>

        <View style={[styles.badge, { backgroundColor: v.badgeBg }]}>
          <Text style={styles.badgeText}>{v.label}</Text>
        </View>
      </View>

      {variant === "pending" && (
        <Button
          title="Marcar como tomado"
          variant="primary"
          onPress={onTake}
          icon={<Check size={20} color="#fff" />}
        />
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  row: { flexDirection: "row", alignItems: "flex-start", gap: 12 },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#E6F4F1",
    alignItems: "center",
    justifyContent: "center",
  },
  info: { flex: 1, gap: 2 },
  name: { fontSize: 16, fontWeight: "600" },
  dose: { fontSize: 13, color: colors.textSecondary },
  time: { fontSize: 13, fontWeight: "600" },
  badge: {
    borderRadius: 6,
    paddingVertical: 3,
    paddingHorizontal: 8,
  },
  badgeText: { fontSize: 12, color: colors.textSecondary },
});
