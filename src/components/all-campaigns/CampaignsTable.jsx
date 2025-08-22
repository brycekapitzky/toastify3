
import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal } from "lucide-react";
import { format, formatDistanceToNow } from 'date-fns';
import { motion } from 'framer-motion';

const statusStyles = {
  Active: 'bg-green-100 text-green-800 border-green-200',
  Paused: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  Completed: 'bg-blue-100 text-blue-800 border-blue-200',
  Draft: 'bg-gray-100 text-gray-800 border-gray-200',
};

const rateColor = (rate) => {
  if (rate > 5) return 'text-green-600';
  if (rate > 2) return 'text-yellow-600';
  return 'text-red-600';
};

export default function CampaignsTable({ campaigns }) {
  return (
    <motion.div 
      className="border rounded-lg bg-white/70 backdrop-blur-sm shadow-md overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50/50">
              <TableHead className="w-1/3">Campaign</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Open Rate</TableHead>
              <TableHead>Reply Rate</TableHead>
              <TableHead>Last Activity</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {campaigns.map((campaign, index) => (
              <motion.tr 
                key={campaign.id} 
                className="hover:bg-gray-50/50"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <TableCell>
                  <Link to={createPageUrl(`CampaignDetail?id=${campaign.id}`)} className="hover:underline">
                    <div className="font-medium">{campaign.name}</div>
                    <div className="text-xs text-gray-500">
                      Created on {format(new Date(campaign.created_date), 'MMM d, yyyy')}
                    </div>
                  </Link>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={statusStyles[campaign.status]}>{campaign.status}</Badge>
                </TableCell>
                <TableCell className={`font-medium ${rateColor(campaign.open_rate)}`}>{campaign.open_rate}%</TableCell>
                <TableCell className={`font-medium ${rateColor(campaign.reply_rate)}`}>{campaign.reply_rate}%</TableCell>
                <TableCell>{formatDistanceToNow(new Date(campaign.last_activity), { addSuffix: true })}</TableCell>
                <TableCell className="text-right">
                  <button className="p-2 rounded-full hover:bg-gray-200/50"><MoreHorizontal className="w-4 h-4" /></button>
                </TableCell>
              </motion.tr>
            ))}
          </TableBody>
        </Table>
      </div>
    </motion.div>
  );
}
