import React from 'react';
import ConversationListItem from './ConversationListItem';

export default function ConversationList({ conversations, selectedConversation, onSelect }) {
  return (
    <div className="h-full overflow-y-auto">
      {conversations.map(convo => (
        <ConversationListItem
          key={convo.id}
          conversation={convo}
          isSelected={selectedConversation?.id === convo.id}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}