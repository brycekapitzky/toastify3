
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Wand2, ThumbsUp, ThumbsDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function AiReplyBox({ suggestedReply }) {
  const [reply, setReply] = useState(suggestedReply);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setReply(suggestedReply);
    setIsEditing(false);
  }, [suggestedReply]);

  return (
    <div className="bg-blue-50/50 border border-blue-200 rounded-lg p-4">
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2">
          <Wand2 className="w-5 h-5 text-blue-600" />
          <h3 className="font-semibold text-gray-900">Suggested Reply</h3>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="w-8 h-8 hover:bg-blue-100"><ThumbsUp className="w-4 h-4" /></Button>
          <Button variant="ghost" size="icon" className="w-8 h-8 hover:bg-blue-100"><ThumbsDown className="w-4 h-4" /></Button>
        </div>
      </div>
      
      {isEditing ? (
        <Textarea 
          value={reply} 
          onChange={(e) => setReply(e.target.value)} 
          className="w-full h-32"
        />
      ) : (
        <div className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed p-2">
          {reply}
        </div>
      )}

      <div className="flex justify-between items-center mt-3">
        <Link to={createPageUrl("AIReplies")}>
          <Button variant="link" className="p-0 h-auto">Open AI Guidance</Button>
        </Link>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setIsEditing(!isEditing)}>
            {isEditing ? 'Cancel' : 'Edit Reply'}
          </Button>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">Send Reply</Button>
        </div>
      </div>
    </div>
  );
}
