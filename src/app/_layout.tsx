
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#2563EB',
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{ title: 'BorrowBuddy' }}
      />

      <Stack.Screen
        name="add-record"
        options={{ title: 'Add New Record' }}
      />

      <Stack.Screen
        name="records"
        options={{ title: 'My Records' }}
      />

      <Stack.Screen
        name="details"
        options={{ title: 'Record Details' }}
      />
    </Stack>
  );
}
