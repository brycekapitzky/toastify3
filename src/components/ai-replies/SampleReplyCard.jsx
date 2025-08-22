
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Send, Bot } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

export default function SampleReplyCard({ sample }) {
  const { prospectName, prospectCompany, incomingMessage, aiReply, tone, confidence } = sample;
  const [isEditing, setIsEditing] = useState(false);
  const [replyText, setReplyText] = useState(aiReply);

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
      <h4 className="font-bold text-gray-800">{prospectName} – {prospectCompany}</h4>
      
      <div className="mt-4">
        <p className="text-sm font-medium text-gray-500 mb-2">Incoming message:</p>
        <blockquote className="border-l-4 border-gray-200 pl-4 py-2 text-gray-600 italic">
          {incomingMessage}
        </blockquote>
      </div>

      <div className="mt-6 bg-blue-50/70 border border-blue-200 rounded-lg p-4">
        <div className="flex justify-between items-center mb-3">
          <p className="text-sm font-medium text-blue-800 flex items-center gap-2">
            <Bot className="w-4 h-4" />
            AI-generated reply:
          </p>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-blue-700 bg-blue-100 border-blue-200">{tone}</Badge>
            <Badge variant="outline" className="text-green-700 bg-green-100 border-green-200">{confidence}% confidence</Badge>
          </div>
        </div>
        
        {isEditing ? (
          <Textarea 
            value={replyText} 
            onChange={(e) => setReplyText(e.target.value)}
            className="w-full h-40 bg-white"
          />
        ) : (
          <div className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
            {replyText}
          </div>
        )}

        <div className="flex justify-end items-center gap-2 mt-4">
          <Button variant="outline" size="sm" onClick={() => setIsEditing(!isEditing)}>
            <Edit className="w-3 h-3 mr-2" />
            {isEditing ? "Save" : "Edit"}
          </Button>
          {/* The Send button was removed as per the outline's updated button section */}
        </div>
      </div>
    </div>
  );
}
