import { View, Text, StyleSheet, Pressable } from "react-native";
import { router } from "expo-router";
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

export default function RescheduleScreen() {
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const slots = selectedDay ? availability[selectedDay] ?? [] : [];

  return (
    <View style={styles.container}>
        <DemoNavigation />
      {/* Header */}
      <Text style={styles.title}>Reschedule Session</Text>

      {/* Current Booking */}
      <View style={styles.card}>
        <View style={styles.avatar} />
        <View>
          <Text style={styles.name}>Dr. Sarah Chen</Text>
          <Text style={styles.subject}>Computer Science</Text>
          <Text style={styles.meta}>Monday, January 6, 2026</Text>
          <Text style={styles.meta}>10:00 AM - 11:00 AM EST</Text>
        </View>
      </View>

      {/* Info Banner */}
      <View style={styles.banner}>
        <Text style={styles.bannerText}>
          Your mentor will be notified of the reschedule request.
        </Text>
      </View>

      {/* Select New Date */}
      <Text style={styles.stepTitle}>Select New Date</Text>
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

      {/* Select New Time */}
      {selectedDay && (
        <>
          <Text style={styles.stepTitle}>Select New Time</Text>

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
        </>
      )}

      {/* Actions */}
      <PrimaryButton
        title="Confirm Reschedule"
        disabled={!selectedDay || !selectedTime}
        onPress={() => router.replace("/confirmation")}
      />

      <Pressable onPress={() => router.back()}>
        <Text style={styles.cancel}>Cancel</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 40,
    padding: 16,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
  },
  card: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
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
  subject: {
    fontSize: 12,
    color: "#6B7280",
  },
  meta: {
    fontSize: 12,
    color: "#374151",
  },
  banner: {
    backgroundColor: "#FEF3C7",
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  bannerText: {
    fontSize: 12,
    color: "#92400E",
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
  cancel: {
    textAlign: "center",
    color: "#374151",
    marginTop: 12,
    fontWeight: "500",
  },
});
