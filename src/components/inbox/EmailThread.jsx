import React from 'react';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';

export default function EmailThread({ messages }) {
  // Sort messages chronologically with oldest first (most recent at bottom)
  const sortedMessages = [...messages].sort((a, b) => 
    new Date(a.timestamp) - new Date(b.timestamp)
  );

  return (
    <div className="space-y-6">
      {sortedMessages.map((message, index) => (
        <div key={index} className="border rounded-lg p-4 bg-white">
          <div className="border-b pb-3 mb-3">
            <h4 className="font-semibold text-sm">{message.subject}</h4>
            <p className="text-xs text-gray-500 mt-1">
              From: {message.from} <br/>
              To: {message.to}
            </p>
          </div>
          <p className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">{message.body}</p>
          <p className="text-xs text-gray-400 mt-4">
            {format(new Date(message.timestamp), "EEEE, MMM d, yyyy 'at' h:mm a")}
          </p>
          <div className="flex items-center gap-2 mt-4">
            <Button variant="outline" size="sm">Reply</Button>
            <Button variant="outline" size="sm">Forward</Button>
          </div>
        </div>
      ))}
    </div>
  );
}