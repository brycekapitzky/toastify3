import React, { useState, useEffect } from 'react';
import { EmailConversation } from '@/api/entities';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import ConversationList from '../components/inbox/ConversationList';
import ConversationDetail from '../components/inbox/ConversationDetail';

export default function Inbox() {
  const [conversations, setConversations] = useState([]);
  const [filteredConversations, setFilteredConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadConversations();
  }, []);

  useEffect(() => {
    let filtered = conversations;
    if (searchQuery) {
      const lowerCaseQuery = searchQuery.toLowerCase();
      filtered = conversations.filter(c => 
        c.prospect_email.toLowerCase().includes(lowerCaseQuery) ||
        c.subject.toLowerCase().includes(lowerCaseQuery) ||
        c.snippet.toLowerCase().includes(lowerCaseQuery)
      );
    }
    setFilteredConversations(filtered);
  }, [searchQuery, conversations]);

  const loadConversations = async () => {
    setIsLoading(true);
    const data = await EmailConversation.list("-last_message_date");
    setConversations(data);
    setFilteredConversations(data);
    if (data.length > 0) {
      setSelectedConversation(data[0]);
    }
    setIsLoading(false);
  };

  const handleSelectConversation = (conversation) => {
    setSelectedConversation(conversation);
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="h-full flex flex-col">
      {/* Top Navigation */}
      <div className="p-4 border-b">
        <div className="flex items-center gap-4">
          <button className="px-3 py-1.5 text-sm font-semibold text-white bg-blue-600 rounded-md">Primary</button>
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <Input 
              placeholder="Search mail..." 
              className="pl-9" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 overflow-hidden">
        {/* Left Pane */}
        <div className="md:col-span-1 xl:col-span-1 border-r h-full overflow-hidden">
          <ConversationList 
            conversations={filteredConversations} 
            selectedConversation={selectedConversation} 
            onSelect={handleSelectConversation} 
          />
        </div>

        {/* Right Pane */}
        <div className="md:col-span-2 xl:col-span-3 h-full overflow-hidden">
          <ConversationDetail conversation={selectedConversation} />
        </div>
      </div>
    </div>
  );
}