import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wand2, PlusCircle } from 'lucide-react';
import EditableStep from './EditableStep';

export const initialSequence = [
  {
    step: 1,
    delay: 0,
    subject: "Quick question about {{company}}'s sales process",
    body: `Hi {{firstName}},\n\nI noticed {{company}} has been growing rapidly in the {{industry}} space.\nI'm curious – what's your current process for managing sales outreach?\n\nWe've helped similar companies in {{industry}} improve efficiency by 3x.\n\nBest regards,\n{{senderName}}`
  },
  {
    step: 2,
    delay: 3,
    subject: "Re: Quick question about {{company}}'s sales process",
    body: `Hi {{firstName}},\n\nJust following up on my previous email about {{company}}'s sales process.\n\nI'd love to share a quick 2-minute case study of how we helped a similar {{industry}} company increase their outreach efficiency.\n\nWould you be interested?\n\nBest,\n{{senderName}}`
  },
  {
    step: 3,
    delay: 7,
    subject: "Last attempt - {{company}}'s sales automation",
    body: `Hi {{firstName}},\n\nThis will be my last attempt to connect with you about {{company}}'s sales automation.\n\nI understand you're busy, but I believe we could help {{company}} achieve significant results.\n\nIf you're not the right person, could you point me in the right direction?\n\nThanks,\n{{senderName}}`
  },
    {
    step: 4,
    delay: 14,
    subject: "Alternative approach?",
    body: `Hi {{firstName}},\n\nI realize my previous emails might not have been relevant to your current priorities.\n\nRather than continuing with the same approach, I wanted to ask: what's the biggest challenge {{company}} is facing with sales outreach right now?\n\nHappy to explore different ways we might be able to help.\n\nBest,\n{{senderName}}`
  },
  {
    step: 5,
    delay: 21,
    subject: "Break-up email - {{company}}'s sales automation",
    body: `Hi {{firstName}},\n\nI've reached out a few times about potentially helping {{company}} with sales automation, but I haven't heard back.\n\nI'm going to assume it's not a priority right now, so this will be my final email.\n\nIf anything changes in the future, feel free to reach out.\n\nBest of luck with {{company}}'s continued growth!\n\n{{senderName}}`
  }
];

export default function EmailSequenceEditor({ sequence, setSequence }) {
  const handleUpdateStep = (stepNumber, updatedData) => {
    setSequence(currentSequence => (currentSequence || []).map(step => 
      step.step === stepNumber ? { ...step, ...updatedData } : step
    ));
  };

  const addStep = () => {
    const currentSequence = sequence || [];
    if (currentSequence.length >= 10) return;
    const newStepNumber = currentSequence.length > 0 ? Math.max(...currentSequence.map(s => s.step)) + 1 : 1;
    const lastStep = currentSequence.length > 0 ? currentSequence[currentSequence.length - 1] : { delay: 0 };
    const newStep = {
      step: newStepNumber,
      delay: (lastStep.delay || 0) + 7,
      subject: "",
      body: `Hi {{firstName}},\n\nFollowing up again.\n\nBest,\n{{senderName}}`
    };
    setSequence(currentSequence => [...currentSequence, newStep]);
  };

  return (
    <Card className="bg-white/70 backdrop-blur-sm shadow-lg border-gray-200/80">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-3 text-lg">
            <span className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
              <Wand2 className="w-5 h-5 text-indigo-600" />
            </span>
            AI Email Sequence
          </CardTitle>
          <Button variant="outline" className="flex items-center gap-2 bg-white/80 group">
            <Wand2 className="w-4 h-4 text-purple-500 group-hover:animate-pulse" />
            Regenerate with AI
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {sequence && sequence.map((step, index) => (
          <EditableStep 
            key={step.step}
            step={step} 
            onUpdate={handleUpdateStep}
            isFirstStep={index === 0}
          />
        ))}
        {sequence && sequence.length < 10 && (
          <div className="text-center pt-2">
            <Button variant="outline" onClick={addStep} className="rounded-full bg-white/80 hover:bg-gray-50 transition-all transform hover:scale-105">
              <PlusCircle className="w-4 h-4 mr-2" />
              Add Step
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}