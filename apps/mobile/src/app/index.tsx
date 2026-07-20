import { useQuery } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { getBaseUrl } from "@/lib/base-url";
import { trpc } from "@/lib/trpc";

export default function HomeScreen() {
  const health = useQuery(trpc.health.check.queryOptions());
  const connected = health.data?.ok === true;

  return (
    <>
      <Stack.Screen options={{ title: "Idea Starter" }} />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Text style={styles.eyebrow}>MOBILE BATTERY INCLUDED</Text>
          <Text style={styles.title}>Start with the problem.</Text>
          <Text style={styles.body}>
            Expo, tRPC, and Better Auth already share the same backend as the web app. Keep this app
            when the product needs a native surface; otherwise your agent may remove it after the
            scope is approved.
          </Text>

          <View style={styles.statusCard}>
            <View style={[styles.dot, connected ? styles.connected : styles.waiting]} />
            <View style={styles.statusText}>
              <Text style={styles.statusTitle}>
                {health.isPending
                  ? "Checking the web API"
                  : connected
                    ? "Shared API connected"
                    : "Start the web app to connect"}
              </Text>
              <Text numberOfLines={1} style={styles.url}>
                {getBaseUrl()}
              </Text>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f4efdf",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 28,
    paddingVertical: 40,
  },
  eyebrow: {
    color: "#b7492d",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.8,
  },
  title: {
    color: "#342f2a",
    fontSize: 54,
    fontWeight: "600",
    letterSpacing: -2.6,
    lineHeight: 54,
    marginTop: 18,
  },
  body: {
    color: "#655d55",
    fontSize: 17,
    lineHeight: 27,
    marginTop: 24,
  },
  statusCard: {
    alignItems: "center",
    backgroundColor: "#fffdf7",
    borderColor: "#342f2a",
    borderWidth: 1,
    flexDirection: "row",
    marginTop: 36,
    padding: 18,
  },
  dot: {
    borderRadius: 6,
    height: 12,
    marginRight: 14,
    width: 12,
  },
  connected: {
    backgroundColor: "#39724d",
  },
  waiting: {
    backgroundColor: "#b7492d",
  },
  statusText: {
    flex: 1,
  },
  statusTitle: {
    color: "#342f2a",
    fontSize: 15,
    fontWeight: "700",
  },
  url: {
    color: "#7d746b",
    fontSize: 12,
    marginTop: 4,
  },
});
