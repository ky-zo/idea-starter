import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/trpc";

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: "#f4efdf" },
          headerStyle: { backgroundColor: "#f4efdf" },
          headerShadowVisible: false,
          headerTitleStyle: { color: "#342f2a", fontWeight: "700" },
        }}
      />
      <StatusBar style="dark" />
    </QueryClientProvider>
  );
}
