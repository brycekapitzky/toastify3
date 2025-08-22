
import React from 'react';
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from 'date-fns';
import { 
  Mail, 
  MessageSquare, 
  Target, 
  UserPlus, 
  Bot, 
  Rocket, 
  Calendar, 
  Settings 
} from 'lucide-react';

const activityIcons = {
  'Reply Received': MessageSquare,
  'Email Sent': Mail,
  'Goal Achieved': Target,
  'Prospect Added': UserPlus,
  'AI Reply': Bot,
  'Campaign Launched': Rocket,
  'Meeting Scheduled': Calendar,
  'System Update': Settings,
};

const iconColors = {
  'Reply Received': 'text-blue-600 bg-blue-100',
  'Email Sent': 'text-green-600 bg-green-100',
  'Goal Achieved': 'text-purple-600 bg-purple-100',
  'Prospect Added': 'text-yellow-600 bg-yellow-100',
  'AI Reply': 'text-indigo-600 bg-indigo-100',
  'Campaign Launched': 'text-red-600 bg-red-100',
  'Meeting Scheduled': 'text-orange-600 bg-orange-100',
  'System Update': 'text-gray-600 bg-gray-100',
};

const statusColors = {
  'Interested': 'bg-green-100 text-green-800 border-green-200',
  'Not Interested': 'bg-red-100 text-red-800 border-red-200',
  'Follow Up': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'Suggested': 'bg-blue-100 text-blue-800 border-blue-200',
  'Confirmed': 'bg-purple-100 text-purple-800 border-purple-200',
  'Completed': 'bg-gray-100 text-gray-800 border-gray-200',
};

const allowedStatusTags = ['Interested', 'Not Interested', 'Follow Up'];

export default function ActivityItem({ activity }) {
  const Icon = activityIcons[activity.activity_type] || Settings;
  const iconColorClass = iconColors[activity.activity_type] || 'text-gray-600 bg-gray-100';
  
  return (
    <div className="flex items-start gap-4 p-4 hover:bg-gray-50/50 transition-colors">
      <div className={`w-10 h-10 ${iconColorClass} rounded-full flex items-center justify-center flex-shrink-0 ring-4 ring-white`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1">
        <h4 className="font-semibold text-sm">{activity.title}</h4>
        <p className="text-sm text-gray-500 mt-0.5">{activity.details}</p>
        <div className="flex items-center gap-2 mt-2">
          {activity.actor_type === 'prospect' && (
            <Badge variant="outline">{activity.actor_name}</Badge>
          )}
          {activity.actor_type === 'campaign' && (
            <Badge variant="outline" className="bg-blue-50 text-blue-700">{activity.actor_name}</Badge>
          )}
          {activity.status_tag && allowedStatusTags.includes(activity.status_tag) && (
            <Badge className={statusColors[activity.status_tag]}>{activity.status_tag}</Badge>
          )}
        </div>
      </div>
      <div className="text-right">
        <div className="text-sm text-gray-500">
          {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
        </div>
      </div>
    </div>
  );
}
