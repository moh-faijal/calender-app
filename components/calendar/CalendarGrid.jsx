import React from "react";
import { Star } from "../../lib/icons";
import {
  getDaysInMonth,
  getFirstDayOfMonth,
  formatDate,
} from "../../lib/utils";

const CalendarGrid = ({
  currentDate,
  events,
  categories,
  onDateClick,
  onEditEvent,
}) => {
  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-28"></div>);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dateKey = formatDate(
        new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
      );
      const dayEvents = events[dateKey] || [];
      const isToday =
        new Date().toDateString() ===
        new Date(
          currentDate.getFullYear(),
          currentDate.getMonth(),
          day
        ).toDateString();

      days.push(
        <div
          key={day}
          onClick={() => onDateClick(day)}
          className={`h-28 p-2 border border-slate-200 cursor-pointer hover:bg-gradient-to-br hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 ${
            isToday
              ? "bg-gradient-to-br from-blue-100 to-indigo-100 border-blue-300 shadow-md"
              : "bg-white hover:shadow-sm"
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div
              className={`text-sm font-semibold ${
                isToday ? "text-blue-700" : "text-slate-700"
              }`}
            >
              {day}
            </div>
            {dayEvents.length > 0 && (
              <div className="flex items-center space-x-1">
                {dayEvents.some((e) => e.priority === "high") && (
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                )}
                <span className="text-xs text-slate-500">
                  {dayEvents.length}
                </span>
              </div>
            )}
          </div>
          <div className="space-y-1">
            {dayEvents.slice(0, 3).map((event) => (
              <div
                key={event.id}
                className={`text-xs ${
                  categories[event.category].color
                } text-white px-2 py-1 rounded-md truncate shadow-sm hover:shadow-md transition-shadow cursor-pointer group`}
                title={`${event.title} - ${event.time || "All day"}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onEditEvent(event);
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="truncate">
                    {event.time && (
                      <span className="mr-1 font-medium">{event.time}</span>
                    )}
                    {event.title}
                  </span>
                  {event.priority === "high" && (
                    <Star className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
                </div>
              </div>
            ))}
            {dayEvents.length > 3 && (
              <div className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
                +{dayEvents.length - 3} more
              </div>
            )}
          </div>
        </div>
      );
    }

    return days;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-2">
      <div className="grid grid-cols-7 text-center font-semibold text-sm text-slate-500 border-b border-slate-200">
        {[
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ].map((day) => (
          <div key={day} className="p-2">
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7">{renderCalendarDays()}</div>
    </div>
  );
};

export default CalendarGrid;
