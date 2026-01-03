import { useState } from "react";
type Screen = "AVAILABILITY" | "BOOKING" | "CONFIRMATION";
import { ScreenParams } from "../types";

export function useScheduling() {
  const [screen, setScreen] = useState<Screen>("AVAILABILITY");
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  function resetBooking() {
    setSelectedDate(null);
    setSelectedTime(null);
    setScreen("AVAILABILITY");
  }

  return {
    screen,
    setScreen,
    selectedDate,
    setSelectedDate,
    selectedTime,
    setSelectedTime,
    resetBooking
  };
}
