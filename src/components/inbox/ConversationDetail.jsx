
import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from '@/components/ui/button';
import { Info, MoreHorizontal } from 'lucide-react';
import AiReplyBox from './AiReplyBox';
import EmailThread from './EmailThread';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function ConversationDetail({ conversation }) {
  if (!conversation) {
    return (
      <div className="flex items-center justify-center h-full bg-gray-50">
        <div className="text-center">
          <p className="text-gray-500">Select a conversation to view details</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b bg-white">
        <div>
          <h3 className="font-semibold">{conversation.prospect_email}</h3>
          <p className="text-sm text-gray-500">{conversation.subject}</p>
        </div>
        <div className="flex items-center gap-2">
          <Select defaultValue={conversation.category}>
            <SelectTrigger className="w-[180px] text-sm h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Uncategorized">Uncategorized</SelectItem>
              <SelectItem value="Not interested">Not interested</SelectItem>
              <SelectItem value="Interested">Interested</SelectItem>
              <SelectItem value="Follow up">Follow up</SelectItem>
              <SelectItem value="Needs Info">Needs Info</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="ghost" size="icon"><Info className="w-4 h-4" /></Button>
          <Button variant="ghost" size="icon"><MoreHorizontal className="w-4 h-4" /></Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <EmailThread messages={conversation.messages} />
        <AiReplyBox suggestedReply={conversation.ai_suggested_reply} />
      </div>
    </div>
  );
}
