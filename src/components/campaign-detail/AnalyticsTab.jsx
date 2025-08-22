import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  Users, 
  Mail, 
  MousePointer, 
  MessageSquare, 
  ThumbsUp, 
  Target,
  TrendingUp
} from 'lucide-react';

const MetricCard = ({ title, value, subtitle, icon: Icon, trend }) => (
  <Card className="bg-white shadow-sm">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium text-gray-600">{title}</CardTitle>
      <Icon className="h-5 w-5 text-gray-400" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold text-gray-900">{value}</div>
      {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
      {trend && (
        <div className="flex items-center text-xs text-green-600 mt-1">
          <TrendingUp className="w-3 h-3 mr-1" />
          <span>{trend}</span>
        </div>
      )}
    </CardContent>
  </Card>
);

const stepData = [
  { step: 'Step 1: Initial Outreach', sent: 1123, opened: 320, openRate: 28.5, replied: 76, clickRate: 4.2, opportunities: 5 },
  { step: 'Step 2: Follow Up', sent: 1047, opened: 267, openRate: 25.5, replied: 45, clickRate: 3.8, opportunities: 4 },
  { step: 'Step 3: Value Proposition', sent: 1002, opened: 231, openRate: 23.1, replied: 38, clickRate: 3.1, opportunities: 2 },
  { step: 'Step 4: Final Attempt', sent: 964, opened: 196, openRate: 20.3, replied: 22, clickRate: 2.8, opportunities: 1 },
];

export default function AnalyticsTab({ campaign }) {
  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <MetricCard
          title="Sequence Started"
          value={campaign.sequence_started.toLocaleString()}
          subtitle={`${campaign.total_prospects.toLocaleString()} total prospects`}
          icon={Users}
        />
        <MetricCard
          title="Open Rate"
          value={`${campaign.open_rate}%`}
          subtitle="814 total opens"
          icon={Mail}
          trend="+2.1%"
        />
        <MetricCard
          title="Click Rate"
          value={`${campaign.click_rate}%`}
          subtitle="47 total clicks"
          icon={MousePointer}
          trend="+0.5%"
        />
        <MetricCard
          title="Reply Rate"
          value={`${campaign.reply_rate}%`}
          subtitle="181 total replies"
          icon={MessageSquare}
          trend="+1.2%"
        />
        <MetricCard
          title="Positive Reply Rate"
          value={`${campaign.positive_reply_rate}%`}
          subtitle="35 positive replies"
          icon={ThumbsUp}
          trend="+0.8%"
        />
        <MetricCard
          title="Opportunities"
          value={campaign.opportunities}
          subtitle="$24K pipeline"
          icon={Target}
          trend="+3 this week"
        />
      </div>

      {/* Activity Graph Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle>Campaign Activity Timeline</CardTitle>
          <p className="text-sm text-gray-500">Daily activity breakdown over the campaign lifecycle</p>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
            <div className="text-center text-gray-500">
              <TrendingUp className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <p className="font-medium">Activity Timeline Chart</p>
              <p className="text-sm">Visualization coming soon</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Step Analytics */}
      <Card>
        <CardHeader>
          <CardTitle>Step-by-Step Performance</CardTitle>
          <p className="text-sm text-gray-500">Detailed breakdown of each sequence step</p>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Step</TableHead>
                <TableHead className="text-right">Sent</TableHead>
                <TableHead className="text-right">Opened</TableHead>
                <TableHead className="text-right">Open Rate</TableHead>
                <TableHead className="text-right">Replied</TableHead>
                <TableHead className="text-right">Click Rate</TableHead>
                <TableHead className="text-right">Opportunities</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stepData.map((step, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{step.step}</TableCell>
                  <TableCell className="text-right">{step.sent.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{step.opened.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{step.openRate}%</TableCell>
                  <TableCell className="text-right">{step.replied}</TableCell>
                  <TableCell className="text-right">{step.clickRate}%</TableCell>
                  <TableCell className="text-right">{step.opportunities}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}