// app/(tabs)/_layout.tsx
import { Tabs } from "expo-router";
import { Image, Text } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: "#000" }, // top header black
        headerTitleAlign: "center",
        tabBarStyle: { backgroundColor: "#000" }, // tab bar black
      }}
    >
      {/* Home tab (chess game) */}
      <Tabs.Screen
        name="index"
        options={{
          headerTitle: () => (
            <Text style={{ fontSize: 24, fontWeight: "bold", color: "#fff" }}>
              Chesster
            </Text>
          ),
          headerShown: true, // show top header
          tabBarIcon: ({ focused }) => (
            <Image
              source={require("../../assets/images/home.png")}
              style={{
                width: 24,
                height: 24,
                tintColor: focused ? "#007bff" : "#888",
              }}
              resizeMode="contain"
            />
          ),
        }}
      />

      {/* Explore tab */}
      <Tabs.Screen
        name="explore"
        options={{
          headerShown: false, // no top header
          tabBarIcon: ({ focused }) => (
            <Image
              source={require("../../assets/images/explorelol.png")}
              style={{
                width: 24,
                height: 24,
                tintColor: focused ? "#007bff" : "#888",
              }}
              resizeMode="contain"
            />
          ),
        }}
      />
    </Tabs>
  );
}
