import { View, Text, StyleSheet, Pressable, ScrollView } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import PrimaryButton from "../components/PrimaryButton";
import DemoNavigation from "../components/DemoNavigation";

export default function ConfirmationScreen() {
  const params = useLocalSearchParams();

  const day =
    typeof params.day === "string"
      ? params.day
      : "Monday, January 6, 2026";

  const time =
    typeof params.time === "string"
      ? params.time
      : "10:00 AM - 11:00 AM";

  return (
    <ScrollView style={styles.container}>
      {/* Demo Navigation (for client testing) */}
      <DemoNavigation />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Booking Confirmed</Text>

        <Pressable onPress={() => router.replace("/")}>
          <Text style={styles.close}>✕</Text>
        </Pressable>
      </View>

      {/* Confirm Tick */}
      <View style={styles.tickWrapper}>
        <Text style={styles.tick}>✓</Text>
      </View>

      <Text style={styles.successText}>
        Your session is confirmed
      </Text>

      {/* Mentor & Booking Details */}
      <View style={styles.card}>
        <View style={styles.avatar} />

        <View style={{ flex: 1 }}>
          <Text style={styles.name}>Dr. Sarah Chen</Text>
          <Text style={styles.subtitle}>
            Computer Science Mentor
          </Text>

          <View style={styles.row}>
            <Text style={styles.label}>Date</Text>
            <Text style={styles.value}>{day}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Time</Text>
            <Text style={styles.value}>{time}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Timezone</Text>
            <Text style={styles.value}>
              Eastern Standard Time (EST)
            </Text>
          </View>
        </View>
      </View>

      {/* Meeting Link */}
      <View style={styles.linkBox}>
        <Text style={styles.linkLabel}>Meeting link</Text>
        <Text style={styles.link}>
          meet.example.com/session-abc123
        </Text>
      </View>

      {/* Info Text */}
      <Text style={styles.infoText}>
        A calendar invite has been sent to your email.
        You’ll receive a reminder 24 hours before the session.
      </Text>

      {/* Actions */}
      <View style={styles.actions}>
        <PrimaryButton title="Add to Calendar" onPress={() => { }} />

        <Pressable onPress={() => router.replace("/")}>
          <Text style={styles.secondaryAction}>
            View My Sessions
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    marginTop: 40,
    backgroundColor: "#fff",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
  },

  close: {
    fontSize: 18,
    color: "#6B7280",
  },

  tickWrapper: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#7C3AED",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginTop: 32,
  },

  tick: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "600",
  },

  successText: {
    textAlign: "center",
    marginTop: 12,
    fontWeight: "500",
  },

  card: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#E5E7EB",
    marginRight: 12,
  },

  name: {
    fontWeight: "600",
  },

  subtitle: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 12,
  },

  row: {
    marginTop: 6,
  },

  label: {
    fontSize: 12,
    color: "#6B7280",
  },

  value: {
    fontSize: 14,
    fontWeight: "500",
  },

  linkBox: {
    marginTop: 16,
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#F9FAFB",
  },

  linkLabel: {
    fontSize: 12,
    color: "#6B7280",
  },

  link: {
    fontSize: 12,
    color: "#2563EB",
    marginTop: 4,
  },

  infoText: {
    fontSize: 12,
    color: "#6B7280",
    marginVertical: 16,
    textAlign: "center",
  },

  secondaryAction: {
  textAlign: "center",
  color: "#374151",
  fontWeight: "500",
  borderWidth: 1,
  borderColor: "#E5E7EB",
  borderRadius: 8,
  paddingVertical: 12,
  paddingHorizontal: 16,
  marginTop: 18,
  backgroundColor: "#FFFFFF",
},


  actions: {
  marginTop: 16,
},

});
