import { useState } from "react";
import { formatDate } from "../lib/utils";

export const useCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState({});
  const [selectedDate, setSelectedDate] = useState(null);
  const [viewMode, setViewMode] = useState("month");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const navigateMonth = (direction) => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + direction);
      return newDate;
    });
  };

  const addEvent = (eventData, editingEvent) => {
    const dateKey = formatDate(selectedDate);
    const newEventData = {
      id: editingEvent ? editingEvent.id : Date.now(),
      ...eventData,
      date: dateKey,
    };

    if (editingEvent) {
      setEvents((prev) => ({
        ...prev,
        [dateKey]: prev[dateKey].map((event) =>
          event.id === editingEvent.id ? newEventData : event
        ),
      }));
    } else {
      setEvents((prev) => ({
        ...prev,
        [dateKey]: [...(prev[dateKey] || []), newEventData],
      }));
    }
  };

  const deleteEvent = (eventId, dateKey) => {
    setEvents((prev) => ({
      ...prev,
      [dateKey]: prev[dateKey].filter((event) => event.id !== eventId),
    }));
  };

  return {
    currentDate,
    setCurrentDate,
    events,
    setEvents,
    selectedDate,
    setSelectedDate,
    viewMode,
    setViewMode,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    navigateMonth,
    addEvent,
    deleteEvent,
  };
};
