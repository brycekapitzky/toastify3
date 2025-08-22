import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Trash2, Save, Wand2, Eye, Bold, Link } from 'lucide-react';

const initialSequence = [
  {
    id: 1,
    subject: "Quick question about {{company}}'s growth",
    delay: 0,
    body: `Hi {{firstName}},

I noticed {{company}} has been expanding rapidly in the {{industry}} space. 

I'm curious - what's your biggest challenge when it comes to scaling your sales operations?

Best,
{{accountSignature}}`
  },
  {
    id: 2,
    subject: "Re: Quick question about {{company}}'s growth",
    delay: 3,
    body: `Hi {{firstName}},

Just following up on my previous message about {{company}}'s sales scaling challenges.

I'd love to share a quick case study of how we helped a similar company in {{industry}} increase their pipeline by 40%.

Worth a 5-minute chat?

Best,
{{accountSignature}}`
  },
  {
    id: 3,
    subject: "Final follow-up - {{company}}'s sales automation",
    delay: 7,
    body: `Hi {{firstName}},

This will be my final attempt to connect with you about {{company}}'s sales automation needs.

If you're not the right person, could you point me in the right direction?

Thanks,
{{accountSignature}}`
  }
];

export default function SequencesTab({ campaign }) {
  const [sequence, setSequence] = useState(initialSequence);
  const [selectedStep, setSelectedStep] = useState(sequence[0]);

  const handleStepSelect = (step) => {
    setSelectedStep(step);
  };

  const handleStepUpdate = (field, value) => {
    setSelectedStep(prev => ({ ...prev, [field]: value }));
    setSequence(prev => prev.map(step => 
      step.id === selectedStep.id ? { ...step, [field]: value } : step
    ));
  };

  const handleDeleteStep = (stepId) => {
    const newSequence = sequence.filter(step => step.id !== stepId);
    setSequence(newSequence);
    if (selectedStep.id === stepId && newSequence.length > 0) {
      setSelectedStep(newSequence[0]);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Panel - Steps List */}
      <div className="lg:col-span-1">
        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="font-semibold text-gray-900 mb-4">Email Sequence Steps</h3>
          <div className="space-y-2">
            {sequence.map((step) => (
              <div
                key={step.id}
                className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                  selectedStep.id === step.id 
                    ? 'bg-blue-50 border-blue-200' 
                    : 'bg-white border-gray-200 hover:bg-gray-50'
                }`}
                onClick={() => handleStepSelect(step)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">Step {step.id}</Badge>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 text-red-500 hover:text-red-700"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteStep(step.id);
                      }}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
                <div className="text-sm font-medium text-gray-900 mt-2 truncate">
                  {step.subject || 'No subject'}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {step.delay === 0 ? 'Send immediately' : `Send in ${step.delay} days`}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - Step Editor */}
      <div className="lg:col-span-2">
        {selectedStep ? (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">
                Edit Step {selectedStep.id}
              </h3>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Eye className="w-4 h-4 mr-2" />
                  Preview
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {/* Delay Setting */}
              <div>
                <label className="text-sm font-medium text-gray-700">Send Delay</label>
                <Select 
                  value={selectedStep.delay.toString()} 
                  onValueChange={(value) => handleStepUpdate('delay', parseInt(value))}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">Send immediately</SelectItem>
                    <SelectItem value="1">1 day later</SelectItem>
                    <SelectItem value="2">2 days later</SelectItem>
                    <SelectItem value="3">3 days later</SelectItem>
                    <SelectItem value="7">1 week later</SelectItem>
                    <SelectItem value="14">2 weeks later</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Subject Line */}
              <div>
                <label className="text-sm font-medium text-gray-700">Subject Line</label>
                <Input
                  className="mt-1"
                  value={selectedStep.subject}
                  onChange={(e) => handleStepUpdate('subject', e.target.value)}
                  placeholder="Enter subject line..."
                />
              </div>

              {/* Email Body */}
              <div>
                <label className="text-sm font-medium text-gray-700">Email Body</label>
                <Textarea
                  className="mt-1 h-64 font-mono text-sm"
                  value={selectedStep.body}
                  onChange={(e) => handleStepUpdate('body', e.target.value)}
                  placeholder="Enter email content..."
                />
              </div>

              {/* Toolbar */}
              <div className="flex items-center justify-between pt-4 border-t">
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Wand2 className="w-4 h-4 mr-2" />
                    AI Rewrite
                  </Button>
                  <Button variant="outline" size="sm">Variables</Button>
                  <Button variant="outline" size="sm">
                    <Bold className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Link className="w-4 h-4" />
                  </Button>
                </div>
                
                <div className="flex items-center gap-2">
                  <Select defaultValue="draft">
                    <SelectTrigger className="w-[140px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Save Draft</SelectItem>
                      <SelectItem value="publish">Save & Publish</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button>
                    <Save className="w-4 h-4 mr-2" />
                    Save
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <p className="text-gray-500">Select a step from the left to edit</p>
          </div>
        )}
      </div>
    </div>
  );
}