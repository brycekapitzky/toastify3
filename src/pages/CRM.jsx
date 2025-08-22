import React, { useState, useEffect } from 'react';
import { EmailConversation } from '@/api/entities';
import CrmSidebar from '../components/crm/CrmSidebar';
import ConversationList from '../components/crm/ConversationList';

export default function CrmPage() {
  const [conversations, setConversations] = useState([]);
  const [filteredConversations, setFilteredConversations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [selectedCategory, setSelectedCategory] = useState('Interested');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('Newest first');

  useEffect(() => {
    loadConversations();
  }, []);

  useEffect(() => {
    let filtered = conversations.filter(c => c.category === selectedCategory);

    if (statusFilter !== 'All') {
      filtered = filtered.filter(c => c.status === statusFilter);
    }
    
    const sorted = filtered.sort((a, b) => {
      const dateA = new Date(a.last_message_date);
      const dateB = new Date(b.last_message_date);
      return sortOrder === 'Newest first' ? dateB - dateA : dateA - dateB;
    });

    setFilteredConversations(sorted);
  }, [conversations, selectedCategory, statusFilter, sortOrder]);

  const loadConversations = async () => {
    setIsLoading(true);
    const data = await EmailConversation.list("-last_message_date");
    setConversations(data);
    setIsLoading(false);
  };
  
  const handleUpdateConversation = async (id, data) => {
    await EmailConversation.update(id, data);
    loadConversations();
  };

  const categoryCounts = conversations.reduce((acc, curr) => {
    if (['Interested', 'Follow Up', 'Needs Info'].includes(curr.category)) {
      acc[curr.category] = (acc[curr.category] || 0) + 1;
    }
    return acc;
  }, {});

  return (
    <div className="flex h-full bg-gray-50">
      <CrmSidebar 
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        counts={categoryCounts}
      />
      <div className="flex-1 flex flex-col p-6 overflow-hidden">
        <ConversationList 
          conversations={filteredConversations}
          isLoading={isLoading}
          onUpdateConversation={handleUpdateConversation}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          sortOrder={sortOrder}
          onSortOrderChange={setSortOrder}
        />
      </div>
    </div>
  );
}