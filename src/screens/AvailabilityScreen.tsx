import { View, Text, ScrollView, StyleSheet } from "react-native";
import { router } from "expo-router";
import { availability } from "../data/availability";
import TimeSlot from "../components/TimeSlot";
import MentorCard from "../components/MentorCard";
import DemoNavigation from "../components/DemoNavigation";

export default function AvailabilityScreen() {
  function selectSlot(day: string, time: string) {
    router.push({
      pathname: "/booking",
      params: { day, time },
    });
  }

  return (
    <ScrollView style={styles.container}>
      <DemoNavigation />
      <MentorCard />

      <Text style={styles.weekText}>
        Week of Jan 6 - Jan 10 · EST
      </Text>

      {Object.entries(availability).map(([day, slots]) => (
        <View key={day} style={styles.dayBlock}>
          <Text style={styles.day}>{day}</Text>

          {slots.length === 0 ? (
            <Text style={styles.noSlots}>No slots</Text>
          ) : (
            <View style={styles.slotRow}>
              {slots.map((time) => (
                <TimeSlot
                  key={time}
                  time={time}
                  onPress={() => selectSlot(day, time)}
                />
              ))}
            </View>
          )}
        </View>
      ))}

      <Text style={styles.helperText}>
        Viewing read-only schedule. Select a time slot from the
        booking screen to schedule a session.
      </Text>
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
  weekText: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 12,
  },
  dayBlock: {
    marginBottom: 16,
  },
  day: {
    fontSize: 16,
    fontWeight: "500",
  },
  slotRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 8,
  },
  noSlots: {
    color: "#9CA3AF",
    marginTop: 4,
  },
  helperText: {
    fontSize: 11,
    color: "#9CA3AF",
    marginTop: 24,
  },
});
