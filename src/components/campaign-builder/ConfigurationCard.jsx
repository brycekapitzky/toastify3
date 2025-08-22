
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Settings, Check } from 'lucide-react';

export default function ConfigurationCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Settings className="w-5 h-5 text-blue-600" />
          Campaign Configuration & Launch
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div>
            <Label htmlFor="timezone">Timezone</Label>
            <Select defaultValue="pacific">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pacific">Pacific (PST)</SelectItem>
                <SelectItem value="mountain">Mountain (MST)</SelectItem>
                <SelectItem value="central">Central (CST)</SelectItem>
                <SelectItem value="eastern">Eastern (EST)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="send-window">Send Window (Required)</Label>
            <Select defaultValue="8am-6pm" disabled>
              <SelectTrigger className="bg-gray-100">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="8am-6pm">8:00 AM – 6:00 PM</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="opt-out">Add Opt Out (Required)</Label>
            <Button disabled variant="outline" className="w-full justify-start mt-2 bg-gray-100 text-gray-800">
              <Check className="w-4 h-4 mr-2 text-green-600"/> Yes
            </Button>
          </div>
        </div>
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm font-medium text-blue-800">Ready to launch: 2,847 prospects • 5-step sequence • 2,500 emails/day</p>
        </div>
      </CardContent>
    </Card>
  );
}
