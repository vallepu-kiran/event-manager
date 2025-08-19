'use client';

import { useState, useEffect } from 'react';

interface Event {
  id: string;
  name: string;
  date: string;
}

const STORAGE_KEY = 'events-manager-data';

export default function EventManager() {
  const [events, setEvents] = useState<Event[]>([]);
  const [eventName, setEventName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const savedEvents = localStorage.getItem(STORAGE_KEY);
    if (savedEvents) {
      try {
        setEvents(JSON.parse(savedEvents));
      } catch (error) {
        console.error('Error loading events from localStorage:', error);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  }, [events]);

  const addEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (eventName.trim() && eventDate) {
      const newEvent: Event = {
        id: Date.now().toString(),
        name: eventName.trim(),
        date: eventDate,
      };
      setEvents(prev => [...prev, newEvent]);
      setEventName('');
      setEventDate('');
    }
  };

  const deleteEvent = (id: string) => {
    setEvents(prev => prev.filter(event => event.id !== id));
  };

  const filteredEvents = events.filter(event =>
    event.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getEventIcon = (date: string) => {
    const eventDate = new Date(date);
    const today = new Date();
    const diffTime = eventDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return '🔴'; // Past events
    if (diffDays === 0) return '🟡'; // Today
    if (diffDays <= 7) return '🟠'; // This week
    return '🟢'; // Future events
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Add Event Form */}
        <div className="lg:col-span-1">
          <div className="bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500 p-[1px] rounded-2xl shadow-2xl">
            <div className="bg-white rounded-2xl p-6 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                  <span className="text-white text-xl">✨</span>
                </div>
                <h2 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Create Event
                </h2>
              </div>
              
              <form onSubmit={addEvent} className="space-y-6">
                <div>
                  <label htmlFor="eventName" className="block text-sm font-semibold text-gray-700 mb-2">
                    Event Name
                  </label>
                  <input
                    type="text"
                    id="eventName"
                    value={eventName}
                    onChange={(e) => setEventName(e.target.value)}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200"
                    placeholder="Enter event name..."
                  />
                </div>
                
                <div>
                  <label htmlFor="eventDate" className="block text-sm font-semibold text-gray-700 mb-2">
                    Event Date
                  </label>
                  <input
                    type="date"
                    id="eventDate"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200"
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3 px-6 rounded-xl hover:from-purple-600 hover:to-blue-600 focus:outline-none focus:ring-4 focus:ring-purple-300 transform hover:scale-105 transition-all duration-200 font-semibold shadow-lg"
                >
                  Add Event ✨
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Events List */}
        <div className="lg:col-span-2">
          {/* Search Box */}
          <div className="bg-white rounded-2xl shadow-xl p-6 mb-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-400 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm">🔍</span>
              </div>
              <label htmlFor="search" className="block text-lg font-bold text-gray-800">
                Search Events
              </label>
            </div>
            <input
              type="text"
              id="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200"
              placeholder="Search by event name..."
            />
          </div>

          {/* Events Grid */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                Your Events
              </h2>
              <div className="bg-gradient-to-r from-purple-100 to-blue-100 px-4 py-2 rounded-full">
                <span className="text-purple-700 font-semibold">{filteredEvents.length} events</span>
              </div>
            </div>
            
            {filteredEvents.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📅</span>
                </div>
                <p className="text-gray-500 text-lg">
                  {events.length === 0 ? 'No events created yet' : 'No events match your search'}
                </p>
                <p className="text-gray-400 text-sm mt-2">
                  {events.length === 0 ? 'Create your first event to get started!' : 'Try a different search term'}
                </p>
              </div>
            ) : (
              <div className="grid gap-4">
                {filteredEvents.map((event) => (
                  <div
                    key={event.id}
                    className="group bg-gradient-to-r from-gray-50 to-gray-100 hover:from-purple-50 hover:to-blue-50 rounded-xl p-4 border-2 border-gray-200 hover:border-purple-300 transition-all duration-300 transform hover:scale-[1.02]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="text-2xl">
                          {getEventIcon(event.date)}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900 text-lg group-hover:text-purple-700 transition-colors">
                            {event.name}
                          </h3>
                          <p className="text-gray-600 text-sm">
                            {new Date(event.date).toLocaleDateString('en-US', {
                              weekday: 'long',
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => deleteEvent(event.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}