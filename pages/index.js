import React, { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { useCalendar } from "../hooks/useCalendar";
import { getFilteredEvents, createSampleEvents } from "../lib/utils";
import { categories, priorities } from "../lib/constants";

import LoadingSpinner from "../components/ui/LoadingSpinner";
import AuthScreen from "../components/auth/AuthScreen";
import Sidebar from "../components/layout/Sidebar";
import CalendarHeader from "../components/calendar/CalendarHeader";
import CalendarGrid from "../components/calendar/CalendarGrid";
import EventListView from "../components/calendar/EventListView";
import EventModal from "../components/modals/EventModal";

export default function Calendar() {
  const { user, loading, handleAuth, handleGoogleSignIn, handleSignOut } =
    useAuth();
  const {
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
  } = useCalendar();

  const [showEventModal, setShowEventModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    if (user && Object.keys(events).length === 0) {
      setEvents(createSampleEvents);
    }
  }, [user, events, setEvents]);

  const handleAuthSubmit = async (formData, authMode) => {
    setAuthLoading(true);
    const result = await handleAuth(formData, authMode);
    setAuthLoading(false);
    return result;
  };

  const handleGoogleAuth = async () => {
    setAuthLoading(true);
    const result = await handleGoogleSignIn();
    setAuthLoading(false);
    return result;
  };

  const handleDateClick = (day) => {
    const clickedDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      day
    );
    setSelectedDate(clickedDate);
    setShowEventModal(true);
    setEditingEvent(null);
  };

  const handleEditEvent = (event) => {
    setEditingEvent(event);
    setSelectedDate(new Date(event.date));
    setShowEventModal(true);
  };

  const handleNewEvent = () => {
    setSelectedDate(new Date());
    setShowEventModal(true);
    setEditingEvent(null);
  };

  const handleSaveEvent = (eventData) => {
    addEvent(eventData, editingEvent);
    setEditingEvent(null);
  };

  const handleDeleteEvent = (eventId, dateKey) => {
    deleteEvent(eventId, dateKey);
  };

  const filteredEvents = getFilteredEvents(
    events,
    searchQuery,
    selectedCategory
  );

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return (
      <AuthScreen
        onAuth={handleAuthSubmit}
        onGoogleSignIn={handleGoogleAuth}
        loading={authLoading}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar
        user={user}
        onNewEvent={handleNewEvent}
        onSignOut={handleSignOut}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        getFilteredEvents={() => filteredEvents}
      />

      <div className="flex-1 p-8 overflow-y-auto">
        <CalendarHeader
          currentDate={currentDate}
          viewMode={viewMode}
          onNavigateMonth={navigateMonth}
          onToday={() => setCurrentDate(new Date())}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {viewMode === "month" && (
          <CalendarGrid
            currentDate={currentDate}
            events={events}
            categories={categories}
            onDateClick={handleDateClick}
            onEditEvent={handleEditEvent}
          />
        )}

        {viewMode === "list" && (
          <div className="pt-4">
            <EventListView
              events={filteredEvents}
              categories={categories}
              onEditEvent={handleEditEvent}
              onDeleteEvent={handleDeleteEvent}
            />
          </div>
        )}
      </div>

      <EventModal
        isOpen={showEventModal}
        onClose={() => setShowEventModal(false)}
        selectedDate={selectedDate}
        editingEvent={editingEvent}
        categories={categories}
        priorities={priorities}
        onSave={handleSaveEvent}
        onDelete={handleDeleteEvent}
      />
    </div>
  );
}
