import { Stack } from 'expo-router';
import { useAuth } from '../../../context/AuthContext';

export default function AuthLayout() {
  const { user, isVerified } = useAuth();
  const needsVerification = !!user && !isVerified;

  return (
    <Stack>
      <Stack.Protected guard={needsVerification}>
        <Stack.Screen name="verify-email" options={{ title: 'Verify Email' }} />
      </Stack.Protected>

      <Stack.Protected guard={!user}>
        <Stack.Screen name="sign-in" options={{ title: 'Sign In' }} />
        <Stack.Screen name="sign-up" options={{ title: 'Sign Up' }} />
      </Stack.Protected>
    </Stack>
  );
}