import { Tabs } from "expo-router";
import { StatusBar } from "react-native";
import { Pill } from "lucide-react-native";
import { House } from "lucide-react-native";
import { Droplet } from "lucide-react-native";

export default function RootLayout() {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <Tabs screenOptions={{ headerShown: false }}>
        <Tabs.Screen
          name="index"
          options={{
            title: "Início",
            tabBarIcon: () => (
             <House size={24} color="#64748b" />
            ),
          }}
        />
        <Tabs.Screen
          name="Agua"
          options={{
            title: "Água",
            tabBarIcon: () => (
              <Droplet size={24} color="#64748b" />
            )
          }}
        />
        <Tabs.Screen
          name="Remedio"
          options={{
            title: "Remédios",
            tabBarIcon: () => (
              <Pill size={24} color="#64748b" />
            )
          }}
        />
      </Tabs>
    </>
  );
}