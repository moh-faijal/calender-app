import React, { useState, useEffect } from "react";
import { X, Calendar, MapPin, Users, Trash2 } from "../../lib/icons";

const EventModal = ({
  isOpen,
  onClose,
  selectedDate,
  editingEvent,
  categories,
  priorities,
  onSave,
  onDelete,
}) => {
  const [eventData, setEventData] = useState({
    title: "",
    time: "",
    description: "",
    category: "work",
    location: "",
    attendees: "",
    priority: "medium",
  });

  useEffect(() => {
    if (editingEvent) {
      setEventData(editingEvent);
    } else {
      setEventData({
        title: "",
        time: "",
        description: "",
        category: "work",
        location: "",
        attendees: "",
        priority: "medium",
      });
    }
  }, [editingEvent, isOpen]);

  const handleSave = () => {
    if (!eventData.title.trim()) return;
    onSave(eventData);
    onClose();
  };

  const handleDelete = () => {
    if (editingEvent) {
      onDelete(editingEvent.id, editingEvent.date);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 transition-opacity duration-300 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg transform scale-100 transition-transform duration-300">
        <div className="p-6 border-b flex items-center justify-between">
          <h3 className="text-xl font-bold text-slate-800">
            {editingEvent ? "Edit Event" : "New Event"}
          </h3>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 transition-colors rounded-full hover:bg-slate-100"
          >
            <X />
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={eventData.title}
              onChange={(e) =>
                setEventData((prev) => ({ ...prev, title: e.target.value }))
              }
              placeholder="Event Title"
              className="w-full border border-slate-300 rounded-lg p-3 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Date
              </label>
              <div className="flex items-center border border-slate-300 rounded-lg p-3 bg-slate-100 text-slate-600">
                <Calendar className="w-5 h-5 mr-2" />
                {selectedDate &&
                  selectedDate.toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Time
              </label>
              <input
                type="time"
                value={eventData.time}
                onChange={(e) =>
                  setEventData((prev) => ({ ...prev, time: e.target.value }))
                }
                className="w-full border border-slate-300 rounded-lg p-3 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Description
            </label>
            <textarea
              value={eventData.description}
              onChange={(e) =>
                setEventData((prev) => ({
                  ...prev,
                  description: e.target.value,
                }))
              }
              rows="3"
              placeholder="Details about the event"
              className="w-full border border-slate-300 rounded-lg p-3 focus:ring-blue-500 focus:border-blue-500"
            ></textarea>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Category
              </label>
              <select
                value={eventData.category}
                onChange={(e) =>
                  setEventData((prev) => ({
                    ...prev,
                    category: e.target.value,
                  }))
                }
                className="w-full border border-slate-300 rounded-lg p-3 focus:ring-blue-500 focus:border-blue-500 capitalize"
              >
                {Object.entries(categories).map(([key, { label }]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Priority
              </label>
              <select
                value={eventData.priority}
                onChange={(e) =>
                  setEventData((prev) => ({
                    ...prev,
                    priority: e.target.value,
                  }))
                }
                className="w-full border border-slate-300 rounded-lg p-3 focus:ring-blue-500 focus:border-blue-500 capitalize"
              >
                {Object.entries(priorities).map(([key, { label }]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Location
            </label>
            <div className="relative">
              <MapPin className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                value={eventData.location}
                onChange={(e) =>
                  setEventData((prev) => ({
                    ...prev,
                    location: e.target.value,
                  }))
                }
                placeholder="e.g., Office, Zoom, Park"
                className="w-full pl-10 border border-slate-300 rounded-lg p-3 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Attendees (comma-separated emails)
            </label>
            <div className="relative">
              <Users className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                value={eventData.attendees}
                onChange={(e) =>
                  setEventData((prev) => ({
                    ...prev,
                    attendees: e.target.value,
                  }))
                }
                placeholder="e.g., john@example.com, jane@example.com"
                className="w-full pl-10 border border-slate-300 rounded-lg p-3 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        <div className="p-6 border-t flex justify-end space-x-3">
          {editingEvent && (
            <button
              onClick={handleDelete}
              className="flex items-center space-x-1 px-4 py-2 text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition-colors font-medium"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete</span>
            </button>
          )}
          <button
            onClick={onClose}
            className="px-4 py-2 text-slate-600 border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!eventData.title.trim()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 font-medium"
          >
            {editingEvent ? "Save Changes" : "Create Event"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventModal;
