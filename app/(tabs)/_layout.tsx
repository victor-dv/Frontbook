import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
export default function RootLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#ff0000",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Timeline",
          tabBarIcon: () => <Ionicons name="home" />,
        }}
      ></Tabs.Screen>
      <Tabs.Screen name="profile" options={{ title: "Profile", 
        tabBarIcon: () => <Ionicons name="person" />
       }}></Tabs.Screen>
    </Tabs>
  );
}
