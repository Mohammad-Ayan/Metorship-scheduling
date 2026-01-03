import { Pressable, Text, StyleSheet } from "react-native";

export default function TimeSlot({ time, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.slot}>
      <Text style={styles.text}>{time}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  slot: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    marginRight: 8,
    marginTop: 8,
    backgroundColor: "#fff",
  },
  text: {
    fontSize: 12,
  },
});
