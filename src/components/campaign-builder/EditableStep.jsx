import React, { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Wand2 } from "lucide-react";

export default function EditableStep({ step, onUpdate, isFirstStep }) {
  const [subject, setSubject] = useState(step.subject);
  const [body, setBody] = useState(step.body);

  const handleBlur = (field, value) => {
    onUpdate(step.step, { [field]: value });
  };

  return (
    <div className="bg-gray-50/50 p-4 rounded-lg border border-gray-200 relative">
      <div className="flex justify-between items-center mb-4">
        <div className="font-semibold text-gray-800">
          Step {step.step}
          <span className="text-sm font-normal text-gray-500 ml-2">
            {step.delay > 0 ? `+ ${step.delay} days` : 'Initial Email'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="flex items-center gap-2">
            Regenerate with AI
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-blue-600 hover:bg-blue-100">
            <Wand2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
      
      <div className="space-y-3">
        {!isFirstStep && (
          <Input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            onBlur={() => handleBlur('subject', subject)}
            placeholder="If left blank this email will send as a reply to the previous email."
            className="bg-white placeholder:text-gray-400"
          />
        )}
        {isFirstStep && (
           <Input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            onBlur={() => handleBlur('subject', subject)}
            placeholder="Subject line"
            className="bg-white"
          />
        )}
        <Textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          onBlur={() => handleBlur('body', body)}
          placeholder="Email body..."
          className="h-40 bg-white"
        />
      </div>
    </div>
  );
}