import React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  Bell,
  Settings,
} from "../../lib/icons";

const CalendarHeader = ({
  currentDate,
  viewMode,
  onNavigateMonth,
  onToday,
  searchQuery,
  onSearchChange,
}) => {
  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center space-x-4">
        <h1 className="text-3xl font-bold text-slate-900">
          {viewMode === "month"
            ? currentDate.toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              })
            : "Event List"}
        </h1>
        {viewMode === "month" && (
          <div className="flex space-x-2">
            <button
              onClick={() => onNavigateMonth(-1)}
              className="p-2 border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={onToday}
              className="px-4 py-2 border border-slate-300 rounded-lg text-slate-600 font-medium hover:bg-slate-100 transition-colors"
            >
              Today
            </button>
            <button
              onClick={() => onNavigateMonth(1)}
              className="p-2 border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <ChevronRight />
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search events..."
            className="w-64 pl-10 pr-4 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
          />
        </div>
        <button
          className="p-3 border border-slate-300 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
          title="Notifications"
        >
          <Bell className="w-5 h-5" />
        </button>
        <button
          className="p-3 border border-slate-300 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
          title="Settings"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default CalendarHeader;
