export const formatDate = (date) => {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(date.getDate()).padStart(2, "0")}`;
};

export const getDaysInMonth = (date) => {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
};

export const getFirstDayOfMonth = (date) => {
  return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
};

export const getFilteredEvents = (events, searchQuery, selectedCategory) => {
  let allEvents = [];
  Object.entries(events).forEach(([date, dayEvents]) => {
    allEvents.push(...dayEvents.map((event) => ({ ...event, date })));
  });

  if (searchQuery) {
    allEvents = allEvents.filter(
      (event) =>
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  if (selectedCategory !== "all") {
    allEvents = allEvents.filter(
      (event) => event.category === selectedCategory
    );
  }

  return allEvents.sort((a, b) => {
    const dateA = new Date(a.date + " " + (a.time || "00:00"));
    const dateB = new Date(b.date + " " + (b.time || "00:00"));
    return dateA - dateB;
  });
};

export const createSampleEvents = (formatDate) => {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const nextWeek = new Date(today);
  nextWeek.setDate(today.getDate() + 7);

  return {
    [formatDate(today)]: [
      {
        id: 1,
        title: "Team Meeting",
        time: "10:00",
        description: "Weekly team sync",
        category: "work",
        location: "Conference Room A",
        attendees: "john@company.com, jane@company.com",
        priority: "high",
      },
      {
        id: 2,
        title: "Lunch with Sarah",
        time: "12:30",
        description: "Catch up lunch",
        category: "personal",
        location: "Downtown Cafe",
        priority: "medium",
      },
    ],
    [formatDate(tomorrow)]: [
      {
        id: 3,
        title: "Gym Workout",
        time: "07:00",
        description: "Morning cardio session",
        category: "health",
        location: "Fitness Center",
        priority: "medium",
      },
    ],
    [formatDate(nextWeek)]: [
      {
        id: 4,
        title: "Project Presentation",
        time: "14:00",
        description: "Q3 results presentation",
        category: "work",
        location: "Main Auditorium",
        attendees: "team@company.com",
        priority: "high",
      },
    ],
  };
};
