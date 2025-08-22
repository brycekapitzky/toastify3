import React from 'react';
import { formatDistanceToNow } from 'date-fns';

export default function ConversationListItem({ conversation, isSelected, onSelect }) {
  return (
    <div
      className={`p-4 border-b cursor-pointer transition-colors duration-200 ${isSelected ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
      onClick={() => onSelect(conversation)}
    >
      <div className="flex justify-between items-start">
        <div className="font-semibold text-sm">{conversation.prospect_email}</div>
        <div className="text-xs text-gray-500">
          {formatDistanceToNow(new Date(conversation.last_message_date), { addSuffix: true })}
        </div>
      </div>
      <div className="text-sm font-medium truncate mt-1">{conversation.subject}</div>
      <p className="text-sm text-gray-600 truncate mt-1">{conversation.snippet}</p>
    </div>
  );
}