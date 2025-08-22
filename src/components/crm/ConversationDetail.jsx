
import React from 'react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Phone, CheckCircle, MoreHorizontal } from 'lucide-react';
import AiReplyBox from '../inbox/AiReplyBox';
import EmailThread from '../inbox/EmailThread';

export default function ConversationDetail({ conversation, onUpdateConversation }) {

  const handleMove = (newCategory) => {
    onUpdateConversation(conversation.id, { category: newCategory });
  };
  
  const handleDone = () => {
    onUpdateConversation(conversation.id, { status: 'Done' });
  };

  return (
    <div className="bg-gray-50 p-6">
      {/* Header Row */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Button variant="outline">Reply</Button>
          <Button variant="outline" onClick={handleDone}><CheckCircle className="w-4 h-4 mr-2" /> Done</Button>
        </div>
        <div className="flex items-center gap-2">
          <Select onValueChange={handleMove} defaultValue={conversation.category}>
            <SelectTrigger className="w-[180px] h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Interested">Interested</SelectItem>
              <SelectItem value="Follow Up">Follow Up</SelectItem>
              <SelectItem value="Needs Info">Needs Info</SelectItem>
              <SelectItem value="Not interested">Not interested</SelectItem>
            </SelectContent>
          </Select>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon"><MoreHorizontal className="w-4 h-4" /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Archive</DropdownMenuItem>
              <DropdownMenuItem>Delete</DropdownMenuItem>
              <DropdownMenuItem>Mark as unread</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Email Thread & AI Reply Box */}
      <div className="space-y-6">
        <EmailThread messages={conversation.messages} />
        {conversation.ai_suggested_reply && (
          <AiReplyBox suggestedReply={conversation.ai_suggested_reply} />
        )}
      </div>
    </div>
  );
}
