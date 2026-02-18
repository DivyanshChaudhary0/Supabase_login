import { router } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ textAlign: "center", paddingVertical: 8 }}>
        This is my home screen, it will show when user is authenticated.
      </Text>
      <Button title="Logout" onPress={() => router.push("/Login")} />
    </View>
  );
}
