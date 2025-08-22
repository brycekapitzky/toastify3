
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Edit, Rocket, Users, Clock, Mail, DollarSign, Check, Loader2 } from "lucide-react";

const emailSequence = [
  { step: 1, delay: 0, subject: "Quick question about {{company}}'s sales process" },
  { step: 2, delay: 3, subject: "Re: Quick question about {{company}}'s sales process" },
  { step: 3, delay: 7, subject: "Last attempt - {{company}}'s sales automation" },
  { step: 4, delay: 14, subject: "Alternative approach?" },
  { step: 5, delay: 21, subject: "Break-up email - {{company}}'s sales automation" },
];

export default function CampaignPreview() {
  const [isLaunching, setIsLaunching] = useState(false);

  const handleLaunch = async () => {
    setIsLaunching(true);
    console.log("Initiating campaign launch...");
    
    // TODO: Integrate Stripe API for payment processing and campaign activation
    // Example:
    // try {
    //   const paymentResult = await stripe.charges.create({ amount: 7117, currency: 'usd', source: 'tok_visa' });
    //   if (paymentResult.paid) {
    //     await Campaign.update(campaignId, { status: 'Active' });
    //     // show success toast and redirect
    //   }
    // } catch (error) {
    //   // show error toast
    // }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log("Campaign launched (simulation).");
    setIsLaunching(false);
  };
  
  return (
    <div className="bg-gray-50/50 min-h-full">
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
            <Link to={createPageUrl("BuildCampaign")}>
                <Button variant="outline"><ArrowLeft className="w-4 h-4 mr-2" /> Back to Builder</Button>
            </Link>
            <div className="flex items-center gap-2">
                <Button variant="outline"><Edit className="w-4 h-4 mr-2" /> Edit Campaign</Button>
                <Button 
                  className="bg-green-600 hover:bg-green-700"
                  onClick={handleLaunch}
                  disabled={isLaunching}
                >
                  {isLaunching ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Launching...
                    </>
                  ) : (
                    <>
                      <Rocket className="w-4 h-4 mr-2" /> Launch Campaign
                    </>
                  )}
                </Button>
            </div>
        </div>
        
        {/* Title */}
        <div>
          <h1 className="text-2xl font-bold">Review your campaign configuration before launching</h1>
        </div>

        {/* Highlight Card */}
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
            <CardHeader>
                <CardTitle>Tech Startup Outreach</CardTitle>
                <p className="text-gray-600">Ready to launch with optimized targeting and AI-powered sequences</p>
            </CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="p-2"><Users className="w-6 h-6 mx-auto mb-2 text-blue-600" /><p className="font-bold text-xl">2,847</p><p className="text-sm text-gray-500">Target Prospects</p></div>
                <div className="p-2"><Clock className="w-6 h-6 mx-auto mb-2 text-blue-600" /><p className="font-bold text-xl">2</p><p className="text-sm text-gray-500">Days Duration</p></div>
                <div className="p-2"><Mail className="w-6 h-6 mx-auto mb-2 text-blue-600" /><p className="font-bold text-xl">2,500</p><p className="text-sm text-gray-500">Daily Emails</p></div>
                <div className="p-2"><DollarSign className="w-6 h-6 mx-auto mb-2 text-blue-600" /><p className="font-bold text-xl">$71.17</p><p className="text-sm text-gray-500">Total Cost</p></div>
            </CardContent>
        </Card>

        {/* Settings Details */}
        <div className="grid md:grid-cols-2 gap-6">
            <Card>
                <CardHeader><CardTitle>Target Audience</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm"><span className="text-gray-500">Job Titles</span><span className="font-medium">CEO, CTO, VP Sales</span></div>
                    <div className="flex justify-between text-sm"><span className="text-gray-500">Industries</span><span className="font-medium">Technology</span></div>
                    <div className="flex justify-between text-sm"><span className="text-gray-500">Company Size</span><span className="font-medium">51-200 employees</span></div>
                    <div className="border-t pt-3 mt-3 flex justify-between text-sm"><span className="text-gray-500">Estimated reach</span><span className="font-bold text-blue-600">23,432 prospects</span></div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader><CardTitle>Campaign Settings</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                    <div className="flex justify-between text-sm"><span className="text-gray-500">Timezone</span><span className="font-medium">Pacific (PST)</span></div>
                    <div className="flex justify-between text-sm"><span className="text-gray-500">Send Window</span><span className="font-medium">8:00 AM - 6:00 PM</span></div>
                    <div className="flex justify-between text-sm"><span className="text-gray-500">Daily Send Limit</span><span className="font-medium">2,500 emails/day</span></div>
                    <div className="flex justify-between text-sm"><span className="text-gray-500">Add Opt-ins</span><Badge variant="outline" className="text-green-700 bg-green-50 border-green-200">Enabled</Badge></div>
                </CardContent>
            </Card>
        </div>
        
        {/* Email Sequence Preview */}
        <Card>
          <CardHeader><CardTitle>Email Sequence Preview</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {emailSequence.map(step => (
                <div key={step.step} className="p-3 rounded-md border flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 font-semibold text-xs">{step.step}</div>
                    <div className="flex-1 text-sm font-medium">Subject: {step.subject}</div>
                </div>
            ))}
          </CardContent>
        </Card>
      </div>
      
      {/* Footer */}
      <div className="sticky bottom-0 bg-white/80 backdrop-blur-sm border-t p-4">
        <div className="max-w-4xl mx-auto">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center">
                        <Check className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="font-semibold text-green-800">Campaign Ready to Launch</p>
                        <p className="text-sm text-green-700">All settings configured. Your campaign will begin sending immediately after launch.</p>
                    </div>
                </div>
                <Button 
                  className="bg-green-600 hover:bg-green-700"
                  onClick={handleLaunch}
                  disabled={isLaunching}
                >
                  {isLaunching ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Launching...
                    </>
                  ) : (
                    <>
                      <Rocket className="w-4 h-4 mr-2" /> Launch Now
                    </>
                  )}
                </Button>
            </div>
        </div>
      </div>
    </div>
  );
}
