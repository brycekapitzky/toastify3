
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Bot, Sparkles, Check, Flame } from "lucide-react";
import SampleReplyCard from "../components/ai-replies/SampleReplyCard";

const sampleData = [
  {
    prospectName: "Sarah Chen",
    prospectCompany: "TechFlow Inc",
    incomingMessage: "Thanks for reaching out! I’d like to learn more about your solution. Could you share some more details about pricing?",
    aiReply: `Hi Sarah,

Great to hear you're interested! We have a few different plans designed to fit teams of all sizes. Our Pro plan, which includes full AI capabilities, is $99/month per user.

You can see a full feature breakdown on our pricing page: [link]

Would you be open to a quick 15-minute demo next week? I can walk you through the platform and answer any questions you have.

Best,
The OutreachPro Team`,
    tone: "Professional",
    confidence: "92"
  },
  {
    prospectName: "Michael Rodriguez",
    prospectCompany: "DataScore",
    incomingMessage: "I'm not the right person for this. You should probably talk to our VP of Sales, Jennifer Lee.",
    aiReply: `Hi Michael,

Thanks so much for pointing me in the right direction, I really appreciate it!

I'll reach out to Jennifer Lee. Have a great rest of your week.

Best,
The OutreachPro Team`,
    tone: "Respectful",
    confidence: "98"
  },
  {
    prospectName: "Emily Thompson",
    prospectCompany: "CloudScale",
    incomingMessage: "We're not looking for any new tools at the moment, but maybe check back in a few months.",
    aiReply: `Hi Emily,

No problem at all, I understand that timing is everything.

I'll make a note to follow up with you in Q2. Until then, feel free to check out our blog for the latest sales automation tips.

Thanks for the reply,
The OutreachPro Team`,
    tone: "Understanding",
    confidence: "84"
  }
];

export default function AIReplies() {
  const [isAiEnabled, setIsAiEnabled] = useState(true);

  return (
    <div className="p-6 bg-gray-50/50 min-h-full">
      <div className="max-w-4xl mx-auto space-y-8">

        {/* Top Control Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="w-6 h-6 text-purple-600" />
              AI Reply Assistant (Pro)
            </CardTitle>
            <p className="text-gray-600">Automatically generate personalized replies to prospect emails.</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border">
              <div className="flex items-center space-x-2">
                <Switch 
                  id="ai-enabled" 
                  checked={isAiEnabled} 
                  onCheckedChange={setIsAiEnabled}
                />
                <Label htmlFor="ai-enabled" className="font-semibold text-sm">
                  {isAiEnabled ? "Enabled" : "Disabled"}
                </Label>
              </div>
              <Button size="sm" className="bg-gradient-to-r from-red-500 to-orange-500 text-white hover:from-red-600 hover:to-orange-600">
                <Flame className="w-4 h-4 mr-2" />
                Free Trial Started
              </Button>
            </div>
            
            <div className="border-t pt-6">
              <Label htmlFor="domain-input" className="font-semibold">Analyze Domain</Label>
              <p className="text-sm text-gray-500 mb-2">Input your domain to train the AI on your company's tone.</p>
              <div className="flex items-center gap-2">
                <Input id="domain-input" placeholder="e.g., yourcompany.com" className="flex-1" />
                <Button variant="outline" className="bg-white">
                  <Sparkles className="w-4 h-4 mr-2 text-purple-600" />
                  Analyze
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sample Replies Section */}
        <div>
          <h2 className="text-xl font-bold text-gray-900">Sample AI-Generated Replies</h2>
          <p className="text-gray-600 mt-1">See how AI would respond to common prospect scenarios.</p>
          <div className="mt-6 space-y-6">
            {sampleData.map((sample, index) => (
              <SampleReplyCard key={index} sample={sample} />
            ))}
          </div>
        </div>

        {/* Upgrade Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl p-8 text-center">
          <Sparkles className="w-8 h-8 mx-auto mb-4" />
          <h2 className="text-2xl font-bold">Upgrade to AI Replies Pro</h2>
          <p className="mt-2 mb-6 max-w-2xl mx-auto text-blue-100">
            Join thousands of sales professionals using AI to respond faster, engage better, and close more deals.
          </p>
          <div className="flex justify-center gap-6 mb-8 text-sm">
            <span className="flex items-center gap-2"><Check className="w-4 h-4 text-green-300" />40% Higher response rates</span>
            <span className="flex items-center gap-2"><Check className="w-4 h-4 text-green-300" />5x Faster replies</span>
            <span className="flex items-center gap-2"><Check className="w-4 h-4 text-green-300" />24/7 Auto-Responses</span>
          </div>
          <Button 
            size="lg" 
            className="bg-white text-blue-600 font-bold hover:bg-gray-100 h-12 px-8 text-base"
          >
            Upgrade to $99/mo
          </Button>
        </div>
      </div>
    </div>
  );
}
