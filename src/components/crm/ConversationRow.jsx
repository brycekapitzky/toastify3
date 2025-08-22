import React from 'react';
import { format } from 'date-fns';
import { ChevronDown, Zap, ArrowUp } from 'lucide-react';
import ConversationDetail from './ConversationDetail';

export default function ConversationRow({ conversation, isExpanded, onExpand, onUpdateConversation }) {
  const PriorityIcon = conversation.priority === 'High' ? Zap : ArrowUp;
  
  return (
    <div className="border-b">
      <div 
        className={`flex items-center p-4 cursor-pointer transition-colors ${isExpanded ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
        onClick={onExpand}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-blue-600 truncate">{conversation.prospect_name || conversation.prospect_email}</span>
            <span className="font-bold truncate">{conversation.subject}</span>
          </div>
          <p className="text-sm text-gray-600 truncate mt-1">{conversation.snippet}</p>
        </div>
        <div className="flex items-center gap-4 ml-4">
          <PriorityIcon className={`w-4 h-4 ${conversation.priority === 'High' ? 'text-yellow-500' : 'text-gray-400'}`} />
          <span className="text-sm text-gray-500 whitespace-nowrap">{format(new Date(conversation.last_message_date), 'MMM d')}</span>
          <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
        </div>
      </div>
      
      {isExpanded && (
        <ConversationDetail 
          conversation={conversation}
          onUpdateConversation={onUpdateConversation} 
        />
      )}
    </div>
  );
}