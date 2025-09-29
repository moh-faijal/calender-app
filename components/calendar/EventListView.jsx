import React from "react";
import { Clock, MapPin, Edit3, Trash2, Calendar } from "../../lib/icons";

const EventListView = ({ events, categories, onEditEvent, onDeleteEvent }) => {
  const groupedByDate = {};

  events.forEach((event) => {
    if (!groupedByDate[event.date]) {
      groupedByDate[event.date] = [];
    }
    groupedByDate[event.date].push(event);
  });

  return (
    <div className="space-y-6">
      {Object.entries(groupedByDate).map(([date, events]) => (
        <div key={date} className="bg-white rounded-xl shadow-sm border">
          <div className="p-4 border-b bg-slate-50 rounded-t-xl">
            <h3 className="font-semibold text-slate-800">
              {new Date(date).toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </h3>
          </div>
          <div className="p-4 space-y-3">
            {events.map((event) => (
              <div
                key={event.id}
                className="flex items-start space-x-4 p-3 rounded-lg hover:bg-slate-50 transition-colors group"
              >
                <div
                  className={`w-4 h-4 ${
                    categories[event.category].color
                  } rounded-full mt-1 flex-shrink-0`}
                ></div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-slate-900 truncate">
                        {event.title}
                      </h4>
                      <div className="flex items-center space-x-4 mt-1 text-sm text-slate-500">
                        {event.time && (
                          <span className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {event.time}
                          </span>
                        )}
                        {event.location && (
                          <span className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {event.location}
                          </span>
                        )}
                        <span className="capitalize">
                          {categories[event.category].label}
                        </span>
                      </div>
                      {event.description && (
                        <p className="text-sm text-slate-600 mt-1">
                          {event.description}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => onEditEvent(event)}
                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDeleteEvent(event.id, event.date)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      {Object.keys(groupedByDate).length === 0 && (
        <div className="text-center py-12">
          <Calendar className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-slate-600 mb-2">
            No events found
          </h3>
          <p className="text-slate-500">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}
    </div>
  );
};

export default EventListView;
