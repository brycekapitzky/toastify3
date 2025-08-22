
import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ContactTable({ contacts, isLoading }) {
  const statusColors = {
    Verified: "bg-green-100 text-green-800",
    Unverified: "bg-yellow-100 text-yellow-800",
    Unavailable: "bg-gray-100 text-gray-800",
  };

  return (
    <div className="border rounded-lg bg-white shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <Table className="min-w-max">
          <TableHeader className="bg-gray-50">
            <TableRow>
              <TableHead className="px-4"><Checkbox /></TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Job Title</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Company Size</TableHead>
              <TableHead>Industry</TableHead>
              <TableHead>Email Status</TableHead>
              <TableHead className="text-right px-4">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array(10).fill(0).map((_, i) => (
                <TableRow key={i}>
                  <TableCell className="px-4"><Skeleton className="h-4 w-4" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-40" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-16" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-28" /></TableCell>
                  <TableCell><Skeleton className="h-6 w-24 rounded-full" /></TableCell>
                  <TableCell className="px-4"><Skeleton className="h-6 w-6" /></TableCell>
                </TableRow>
              ))
            ) : (
              contacts.map((contact) => (
                <TableRow key={contact.id}>
                  <TableCell className="px-4"><Checkbox /></TableCell>
                  <TableCell>
                    <div className="font-semibold">{contact.full_name}</div>
                    <div className="text-xs text-gray-500">{contact.email}</div>
                  </TableCell>
                  <TableCell>{contact.job_title}</TableCell>
                  <TableCell>
                     <div className="font-medium">{contact.company_name}</div>
                     <a href={`http://${contact.company_website}`} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline">{contact.company_website}</a>
                  </TableCell>
                  <TableCell>{contact.company_location}</TableCell>
                  <TableCell>{contact.company_size}</TableCell>
                  <TableCell>{contact.industry}</TableCell>
                  <TableCell>
                    <Badge className={statusColors[contact.email_status] || statusColors.Unavailable}>
                      {contact.email_status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right px-4">
                     <Button variant="ghost" size="icon">
                        <MoreHorizontal className="w-4 h-4" />
                     </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
