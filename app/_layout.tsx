import { AuthContextProvider, useAuth } from "@/context/authConext";
import { Stack } from "expo-router";
import { ActivityIndicator, View } from "react-native";

const NavigationStack = () => {
  const { user, loading } = useAuth();
  console.log("user", user);
  console.log("loading", loading);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack>
      <Stack.Protected guard={user ? true : false}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
      </Stack.Protected>

      <Stack.Protected guard={!user}>
        <Stack.Screen name="Login" options={{ headerShown: false }} />
        <Stack.Screen name="Register" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
};

export default function RootLayout() {
  return (
    <AuthContextProvider>
      <NavigationStack />
    </AuthContextProvider>
  );
}
