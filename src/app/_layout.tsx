import { Stack } from "expo-router";
import { ActivityIndicator, View } from "react-native";
import { AuthProvider, useAuth } from "../../context/AuthContext";

function RootNavigator() {
  const { user, loading, isVerified } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* 1. Logged in AND email verified -> Home */}
      <Stack.Protected guard={!!user && isVerified}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>

      {/* 2. Logged in BUT email NOT verified -> Verify screen */}
      <Stack.Protected guard={!!user && !isVerified}>
        <Stack.Screen name="(auth)/verify-email" />
      </Stack.Protected>

      {/* 3. Logged out -> Sign In / Sign Up */}
      <Stack.Protected guard={!user}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}
