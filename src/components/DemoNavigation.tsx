import { View, Text, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";

const routes = [
  { label: "Availability", path: "/" },
  { label: "Booking", path: "/booking", params: { day: "Monday", time: "10:00 AM" } },
  { label: "Confirmation", path: "/confirmation" },
  { label: "Reschedule", path: "/reschedule" },
  { label: "Empty State", path: "/empty" },
];

export default function DemoNavigation() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Demo Navigation:</Text>

      <View style={styles.row}>
        {routes.map((r) => (
          <Pressable
            key={r.label}
            style={styles.button}
            onPress={() =>
              router.push({
                pathname: r.path,
                params: r.params,
              })
            }
          >
            <Text style={styles.text}>{r.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 8,
    borderRadius: 10,
    backgroundColor: "#F9FAFB",
    borderColor: "#E5E7EB",
  },
  title: {
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 4,
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  button: {
    paddingVertical: 4,
    paddingHorizontal: 6,
    backgroundColor: "#EDE9FE",
    borderRadius: 6,
    marginRight: 8,
    marginBottom: 6,
  },
  text: {
    fontSize: 9,
    color: "#4C1D95",
  },
});
