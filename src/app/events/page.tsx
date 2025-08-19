import EventManager from '@/components/EventManager';

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-50 to-cyan-100 py-8">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent mb-4">
          Event Manager
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto px-4">
          Organize, track, and manage your events with style ✨
        </p>
      </div>
      <EventManager />
    </div>
  );
}