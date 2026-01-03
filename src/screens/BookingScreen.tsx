import { View, Text, StyleSheet, Pressable } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import PrimaryButton from "../components/PrimaryButton";
import { availability } from "../data/availability";
import DemoNavigation from "../components/DemoNavigation";


const DAYS = [
  { label: "Mon", value: "Monday", date: "Jan 6" },
  { label: "Tue", value: "Tuesday", date: "Jan 7" },
  { label: "Wed", value: "Wednesday", date: "Jan 8" },
  { label: "Thu", value: "Thursday", date: "Jan 9" },
  { label: "Fri", value: "Friday", date: "Jan 10" },
];

export default function BookingScreen() {
  const params = useLocalSearchParams();
  const initialDay = typeof params.day === "string" ? params.day : null;

  const [selectedDay, setSelectedDay] = useState<string | null>(initialDay);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  if (!initialDay) {
    router.replace("/empty");
    return null;
  }

  const slots = selectedDay ? availability[selectedDay] ?? [] : [];

  return (
    <View style={styles.container}>
      <DemoNavigation />
      {/* Header */}
      <Text style={styles.title}>Book a Session</Text>
      <Text style={styles.subTitle}>Dr. Sarah Chen</Text>
      <Text style={styles.muted}>60 min session</Text>

      {/* Step 1: Date */}
      <Text style={styles.stepTitle}>1  Date</Text>
      <View style={styles.dateRow}>
        {DAYS.map((day) => {
          const selected = selectedDay === day.value;
          return (
            <Pressable
              key={day.value}
              style={[
                styles.dateCard,
                selected && styles.dateSelected,
              ]}
              onPress={() => {
                setSelectedDay(day.value);
                setSelectedTime(null);
              }}
            >
              <Text style={styles.dateLabel}>{day.label}</Text>
              <Text style={styles.dateText}>{day.date}</Text>
            </Pressable>
          );
        })}
      </View>

      {/* Step 2: Time */}
      <Text style={styles.stepTitle}>2  Time</Text>

      {slots.length === 0 ? (
        <Text style={styles.noSlots}>No slots available</Text>
      ) : (
        <View style={styles.timeRow}>
          {slots.map((time) => (
            <Pressable
              key={time}
              style={[
                styles.timeSlot,
                selectedTime === time && styles.timeSelected,
              ]}
              onPress={() => setSelectedTime(time)}
            >
              <Text>{time}</Text>
            </Pressable>
          ))}
        </View>
      )}

      <Text style={styles.timezone}>Timezone: EST (UTC-5)</Text>

      <PrimaryButton
        title="Confirm Booking"
        disabled={!selectedDay || !selectedTime}
        onPress={() =>
          router.push({
            pathname: "/confirmation",
            params: { day: selectedDay, time: selectedTime },
          })
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    marginTop: 40,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
  },
  subTitle: {
    marginTop: 4,
    fontWeight: "500",
  },
  muted: {
    color: "#6B7280",
    marginBottom: 16,
  },
  stepTitle: {
    fontSize: 14,
    fontWeight: "500",
    marginTop: 16,
  },
  dateRow: {
    flexDirection: "row",
    marginTop: 8,
  },
  dateCard: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 10,
    padding: 10,
    marginRight: 8,
    alignItems: "center",
  },
  dateSelected: {
    borderColor: "#7C3AED",
    backgroundColor: "#EDE9FE",
  },
  dateLabel: {
    fontSize: 12,
    fontWeight: "500",
  },
  dateText: {
    fontSize: 12,
    color: "#6B7280",
  },
  timeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 8,
  },
  timeSlot: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginRight: 8,
    marginTop: 8,
  },
  timeSelected: {
    borderColor: "#7C3AED",
    backgroundColor: "#EDE9FE",
  },
  noSlots: {
    color: "#9CA3AF",
    marginTop: 8,
  },
  timezone: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 16,
  },
});
