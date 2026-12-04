import { useState } from "react";
import { Alert, Button, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../../../context/AuthContext";

export default function VerifyEmailScreen() {
  const { user, reloadUser, resendVerification, logout } = useAuth();
  const [checking, setChecking] = useState(false);

  const handleCheckVerification = async () => {
    setChecking(true);
    try {
      const verified = await reloadUser();
      if (!verified) {
        Alert.alert(
          "Not Verified Yet",
          "Please click the verification link sent to your email first, then tap this button again.",
        );
      }
      // If verified === true, RootNavigator automatically moves to (app)
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setChecking(false);
    }
  };

  const handleResend = async () => {
    try {
      await resendVerification();
      Alert.alert(
        "Email Sent",
        "A new verification link has been sent to your inbox.",
      );
    } catch (error: any) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verify Your Email</Text>
      <Text style={styles.subtitle}>
        We sent a verification link to:{"\n"}
        <Text style={styles.email}>{user?.email}</Text>
      </Text>
      <Text style={styles.instructions}>
        Open your email, click the link, and come back here.
      </Text>

      <Button
        title={checking ? "Checking..." : "I've Verified My Email"}
        onPress={handleCheckVerification}
        disabled={checking}
      />
      <Button title="Resend Verification Email" onPress={handleResend} />
      <Button
        title="Use Different Account (Sign Out)"
        color="#FF3B30"
        onPress={logout}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, gap: 14 },
  title: { fontSize: 24, fontWeight: "bold", textAlign: "center" },
  subtitle: { fontSize: 15, textAlign: "center", color: "#444" },
  email: { fontWeight: "bold", color: "#000" },
  instructions: {
    fontSize: 14,
    textAlign: "center",
    color: "#666",
    marginBottom: 8,
  },
});
