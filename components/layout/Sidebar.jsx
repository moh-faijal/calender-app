import React from "react";
import { Calendar, Plus, Grid3X3, List, LogOut } from "../../lib/icons";
import { categories } from "../../lib/constants";

const Sidebar = ({
  user,
  onNewEvent,
  onSignOut,
  selectedCategory,
  onCategoryChange,
  viewMode,
  onViewModeChange,
  getFilteredEvents,
}) => {
  return (
    <div className="w-64 bg-white border-r border-slate-200 p-6 flex flex-col shadow-lg">
      <div className="flex items-center space-x-3 mb-8">
        <Calendar className="w-8 h-8 text-blue-600 flex-shrink-0" />
        <h2 className="text-xl font-bold text-slate-800">CalendarPro</h2>
      </div>

      <button
        onClick={onNewEvent}
        className="w-full flex items-center justify-center space-x-2 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors mb-6 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
      >
        <Plus className="w-5 h-5" />
        <span>New Event</span>
      </button>

      <div className="space-y-4 mb-8">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
          Categories
        </h3>
        <div className="space-y-2">
          <button
            onClick={() => onCategoryChange("all")}
            className={`w-full text-left p-2 rounded-lg transition-colors flex items-center justify-between ${
              selectedCategory === "all"
                ? "bg-blue-100 text-blue-700 font-medium"
                : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            All Events
            <span className="text-xs font-medium">
              {getFilteredEvents().length}
            </span>
          </button>
          {Object.entries(categories).map(([key, { color, label }]) => (
            <button
              key={key}
              onClick={() => onCategoryChange(key)}
              className={`w-full text-left p-2 rounded-lg transition-colors flex items-center space-x-2 justify-between ${
                selectedCategory === key
                  ? "bg-blue-100 text-blue-700 font-medium"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              <div className="flex items-center space-x-2">
                <span className={`w-3 h-3 ${color} rounded-full`}></span>
                <span>{label}</span>
              </div>
              <span className="text-xs font-medium">
                {getFilteredEvents().filter((e) => e.category === key).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-auto">
        <div className="flex space-x-2 p-1 bg-slate-100 rounded-lg">
          <button
            onClick={() => onViewModeChange("month")}
            className={`p-2 rounded-lg flex-1 transition-colors ${
              viewMode === "month"
                ? "bg-white shadow-sm text-blue-600"
                : "text-slate-500 hover:bg-slate-200"
            }`}
            title="Month View"
          >
            <Grid3X3 className="w-5 h-5 mx-auto" />
          </button>
          <button
            onClick={() => onViewModeChange("list")}
            className={`p-2 rounded-lg flex-1 transition-colors ${
              viewMode === "list"
                ? "bg-white shadow-sm text-blue-600"
                : "text-slate-500 hover:bg-slate-200"
            }`}
            title="List View"
          >
            <List className="w-5 h-5 mx-auto" />
          </button>
        </div>

        <div className="flex items-center space-x-3 mt-8 pt-4 border-t border-slate-200">
          <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
            {user.displayName ? user.displayName[0] : user.email[0]}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-slate-800 truncate">
              {user.displayName || user.email}
            </p>
            <p className="text-xs text-slate-500 truncate">{user.email}</p>
          </div>
          <button
            onClick={onSignOut}
            className="p-1 text-slate-400 hover:text-red-500 transition-colors flex-shrink-0"
            title="Sign Out"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
