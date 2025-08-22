import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Save, Rocket } from 'lucide-react';

export default function OptionsTab({ campaign }) {
  const [options, setOptions] = useState({
    stopOnReply: true,
    openTracking: true,
    clickTracking: true,
    autoFollowUp: false,
    weekendsOnly: false,
    respectTimezone: true,
  });

  const handleOptionChange = (key, value) => {
    setOptions(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      {/* Email Behavior */}
      <Card>
        <CardHeader>
          <CardTitle>Email Behavior</CardTitle>
          <p className="text-sm text-gray-500">Control how your campaign handles prospect interactions</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="stop-on-reply" className="text-base">Stop Sending Emails on Reply</Label>
              <div className="text-sm text-gray-500">
                Automatically pause sequence when prospect replies
              </div>
            </div>
            <Switch
              id="stop-on-reply"
              checked={options.stopOnReply}
              onCheckedChange={(value) => handleOptionChange('stopOnReply', value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="auto-followup" className="text-base">Auto Follow-Up</Label>
              <div className="text-sm text-gray-500">
                Automatically send follow-ups after no response
              </div>
            </div>
            <Switch
              id="auto-followup"
              checked={options.autoFollowUp}
              onCheckedChange={(value) => handleOptionChange('autoFollowUp', value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Tracking Options */}
      <Card>
        <CardHeader>
          <CardTitle>Tracking & Analytics</CardTitle>
          <p className="text-sm text-gray-500">Configure email tracking and engagement metrics</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="open-tracking" className="text-base">Open Tracking</Label>
              <div className="text-sm text-gray-500">
                Track when prospects open your emails
              </div>
            </div>
            <Switch
              id="open-tracking"
              checked={options.openTracking}
              onCheckedChange={(value) => handleOptionChange('openTracking', value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="click-tracking" className="text-base">Click Tracking</Label>
              <div className="text-sm text-gray-500">
                Track clicks on links in your emails
              </div>
            </div>
            <Switch
              id="click-tracking"
              checked={options.clickTracking}
              onCheckedChange={(value) => handleOptionChange('clickTracking', value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Send Schedule */}
      <Card>
        <CardHeader>
          <CardTitle>Send Schedule</CardTitle>
          <p className="text-sm text-gray-500">When and how your emails are delivered</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="weekends-only" className="text-base">Weekdays Only</Label>
              <div className="text-sm text-gray-500">
                Only send emails Monday through Friday
              </div>
            </div>
            <Switch
              id="weekends-only"
              checked={options.weekendsOnly}
              onCheckedChange={(value) => handleOptionChange('weekendsOnly', value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="respect-timezone" className="text-base">Respect Timezone</Label>
              <div className="text-sm text-gray-500">
                Send emails during prospect's business hours
              </div>
            </div>
            <Switch
              id="respect-timezone"
              checked={options.respectTimezone}
              onCheckedChange={(value) => handleOptionChange('respectTimezone', value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Save Actions */}
      <div className="flex items-center justify-end gap-3 pt-4">
        <Button variant="outline">
          <Save className="w-4 h-4 mr-2" />
          Save Settings
        </Button>
        <Button>
          <Rocket className="w-4 h-4 mr-2" />
          Save & Launch
        </Button>
      </div>
    </div>
  );
}