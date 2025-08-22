import React, { useState, useEffect } from 'react';
import { Contact } from '@/api/entities';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, Users, Mail, MessageSquare, AlertCircle } from 'lucide-react';

const statusStyles = {
  'Contacted': 'bg-green-100 text-green-800 border-green-200',
  'Not Contacted': 'bg-gray-100 text-gray-800 border-gray-200',
  'Bounced': 'bg-red-100 text-red-800 border-red-200',
  'Replied': 'bg-blue-100 text-blue-800 border-blue-200',
  'Unsubscribed': 'bg-yellow-100 text-yellow-800 border-yellow-200',
};

export default function LeadsTab({ campaign }) {
  const [leads, setLeads] = useState([]);
  const [filteredLeads, setFilteredLeads] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadLeads();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filtered = leads.filter(lead => 
        lead.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.company_name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredLeads(filtered);
    } else {
      setFilteredLeads(leads);
    }
  }, [searchQuery, leads]);

  const loadLeads = async () => {
    setIsLoading(true);
    const data = await Contact.list('-created_date', 50);
    // Add mock status for demo
    const leadsWithStatus = data.map(lead => ({
      ...lead,
      status: ['Contacted', 'Not Contacted', 'Bounced', 'Replied', 'Unsubscribed'][Math.floor(Math.random() * 5)]
    }));
    setLeads(leadsWithStatus);
    setFilteredLeads(leadsWithStatus);
    setIsLoading(false);
  };

  const counters = {
    total: leads.length,
    contacted: leads.filter(l => l.status === 'Contacted').length,
    replies: leads.filter(l => l.status === 'Replied').length,
    bounced: leads.filter(l => l.status === 'Bounced').length,
  };

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <Input 
            placeholder="Search by name, email, or domain..." 
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-sm text-gray-600">
            <Users className="w-4 h-4" />
            <span>{counters.total}</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-green-600">
            <Mail className="w-4 h-4" />
            <span>{counters.contacted}</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-blue-600">
            <MessageSquare className="w-4 h-4" />
            <span>{counters.replies}</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-red-600">
            <AlertCircle className="w-4 h-4" />
            <span>{counters.bounced}</span>
          </div>
        </div>
      </div>

      {/* Leads Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead>Email</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Contact Name</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Website</TableHead>
              <TableHead>Job Title</TableHead>
              <TableHead>Headcount</TableHead>
              <TableHead>Industry</TableHead>
              <TableHead>Location</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={9} className="text-center py-8 text-gray-500">
                  Loading leads...
                </TableCell>
              </TableRow>
            ) : filteredLeads.length > 0 ? (
              filteredLeads.map((lead) => (
                <TableRow key={lead.id} className="hover:bg-gray-50">
                  <TableCell className="font-mono text-sm">{lead.email}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={statusStyles[lead.status]}>
                      {lead.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">{lead.full_name}</TableCell>
                  <TableCell>{lead.company_name}</TableCell>
                  <TableCell className="text-blue-600 text-sm">{lead.company_website}</TableCell>
                  <TableCell className="text-sm">{lead.job_title}</TableCell>
                  <TableCell className="text-sm">{lead.company_size}</TableCell>
                  <TableCell className="text-sm">{lead.industry}</TableCell>
                  <TableCell className="text-sm">{lead.company_location}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={9} className="text-center py-8 text-gray-500">
                  No leads found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {!isLoading && filteredLeads.length > 0 && (
        <div className="text-center">
          <Button variant="outline">
            Load More Leads →
          </Button>
        </div>
      )}
    </div>
  );
}