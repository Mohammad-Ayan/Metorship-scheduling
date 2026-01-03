import { View, Text, StyleSheet } from "react-native";

export default function MentorCard() {
  return (
    <View style={styles.card}>
      <View style={styles.avatar} />
      <View>
        <Text style={styles.name}>Dr. Sarah Chen</Text>
        <Text style={styles.subtitle}>Computer Science</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  avatar: {
    width: 40,
    height: 40,
    marginTop: 10,
    borderRadius: 20,
    backgroundColor: "#E5E7EB",
    marginRight: 12,
  },
  name: {
    fontWeight: "600",
    fontSize: 16,
    marginTop: 10,
  },
  subtitle: {
    color: "#6B7280",
    fontSize: 12,
  },
});
