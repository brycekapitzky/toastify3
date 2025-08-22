import React, { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ConversationRow from './ConversationRow';

export default function ConversationList({ 
  conversations, 
  isLoading, 
  onUpdateConversation,
  statusFilter,
  onStatusFilterChange,
  sortOrder,
  onSortOrderChange
}) {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header Controls */}
      <div className="flex items-center justify-end gap-4 mb-4">
        <Select value={statusFilter} onValueChange={onStatusFilterChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="All statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All statuses</SelectItem>
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Done">Done</SelectItem>
          </SelectContent>
        </Select>
        <Select value={sortOrder} onValueChange={onSortOrderChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Newest first">Newest first</SelectItem>
            <SelectItem value="Oldest first">Oldest first</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto bg-white border rounded-lg shadow-sm">
        {isLoading ? (
          <div className="p-8 text-center text-gray-500">Loading...</div>
        ) : conversations.length === 0 ? (
          <div className="p-8 text-center text-gray-500">No conversations in this category.</div>
        ) : (
          conversations.map(convo => (
            <ConversationRow 
              key={convo.id}
              conversation={convo}
              isExpanded={expandedId === convo.id}
              onExpand={() => toggleExpand(convo.id)}
              onUpdateConversation={onUpdateConversation}
            />
          ))
        )}
      </div>
    </div>
  );
}