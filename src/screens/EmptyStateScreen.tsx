import { View, Text, StyleSheet, Pressable, ScrollView } from "react-native";
import { router } from "expo-router";
import PrimaryButton from "../components/PrimaryButton";
import DemoNavigation from "../components/DemoNavigation";

export default function EmptyStateScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Demo Navigation */}
      <DemoNavigation />

      {/* Mentor Info */}
      <View style={styles.mentorCard}>
        <View style={styles.avatar} />
        <View>
          <Text style={styles.name}>Dr. Sarah Chen</Text>
          <Text style={styles.subject}>Computer Science</Text>
        </View>
      </View>

      {/* Empty Icon */}
      <View style={styles.iconWrapper}>
        <View style={styles.iconCircle}>
          <Text style={styles.icon}>📅</Text>
        </View>
      </View>

      {/* Empty State Text */}
      <Text style={styles.title}>No Available Slots</Text>

      <Text style={styles.subtitle}>
        This mentor doesn’t have any available time slots at the moment.
        Check back later or set up a notification.
      </Text>

      {/* Primary CTA */}
      <PrimaryButton
        title="Notify Me When Available"
        onPress={() => {}}
      />

      {/* Secondary CTA */}
      <Pressable
        style={styles.secondaryButton}
        onPress={() => router.replace("/")}
      >
        <Text style={styles.secondaryText}>View Other Mentors</Text>
      </Pressable>

      {/* Helper Section */}
      <View style={styles.helperBox}>
        <Text style={styles.helperTitle}>What you can do:</Text>
        <Text style={styles.helperItem}>
          • Enable notifications to get alerted when slots open
        </Text>
        <Text style={styles.helperItem}>
          • Browse other mentors in Computer Science
        </Text>
        <Text style={styles.helperItem}>
          • Check this mentor’s availability next week
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
    marginTop: 40,
  },

  mentorCard: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 32,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#E5E7EB",
    marginTop: 10,
    marginRight: 12,
  },

  name: {
    marginTop: 10,
    fontWeight: "600",
  },

  subject: {
    fontSize: 12,
    color: "#6B7280",
  },

  iconWrapper: {
    alignItems: "center",
    marginBottom: 16,
  },

  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },

  icon: {
    fontSize: 24,
  },

  title: {
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
    marginTop: 8,
  },

  subtitle: {
    textAlign: "center",
    marginVertical: 12,
    color: "#6B7280",
    fontSize: 13,
    lineHeight: 18,
  },

  secondaryButton: {
    marginTop: 12,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
  },

  secondaryText: {
    textAlign: "center",
    fontWeight: "500",
    color: "#374151",
  },

  helperBox: {
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#F9FAFB",
  },

  helperTitle: {
    fontWeight: "600",
    marginBottom: 8,
  },

  helperItem: {
    fontSize: 12,
    color: "#374151",
    marginTop: 4,
  },
});
