import React from 'react';

interface TimelineEvent {
  time: string;
  title: string;
  description: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

const Timeline: React.FC<TimelineProps> = ({ events }) => {
  return (
    <div className="relative">
      <div className="border-l-2 border-gray-200">
        {events.map((event, index) => (
          <div key={index} className="mb-8 ml-4">
            <div className="flex items-center mb-1">
              <div className="bg-blue-500 w-3 h-3 rounded-full -ml-1 mr-3"></div>
              <h4 className="text-lg font-semibold text-gray-900">{event.title}</h4>
            </div>
            <p className="text-sm text-gray-700 mb-2">{event.time}</p>
            <p className="text-gray-600">{event.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;