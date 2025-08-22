
import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Eye, MoreHorizontal, MousePointerClick, Reply, SortAsc, SortDesc, ArrowUpDown } from 'lucide-react';
import { format } from 'date-fns';
import ProspectAvatar from './ProspectAvatar';

export default function ProspectTable({ prospects, onSort, sortField, sortDirection }) {

  const getSortIcon = (field) => {
    if (sortField === field) {
      if (sortDirection === 'asc') {
        return <SortAsc className="w-3 h-3 ml-1" />;
      } else {
        return <SortDesc className="w-3 h-3 ml-1" />;
      }
    }
    return <ArrowUpDown className="w-3 h-3 ml-1 text-gray-400" />;
  };

  return (
    <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <Table className="min-w-full">
          <TableHeader>
            <TableRow>
              <TableHead className="w-12 px-4"><Checkbox /></TableHead>
              <TableHead className="w-1/3">
                <Button variant="ghost" onClick={() => onSort('full_name')}>Name {getSortIcon('full_name')}</Button>
              </TableHead>
              <TableHead>
                <Button variant="ghost" onClick={() => onSort('stage')}>Stage {getSortIcon('stage')}</Button>
              </TableHead>
              <TableHead>
                <Button variant="ghost" onClick={() => onSort('last_engagement')}>Engagement {getSortIcon('last_engagement')}</Button>
              </TableHead>
              <TableHead>
                <Button variant="ghost" onClick={() => onSort('next_send')}>Next Send {getSortIcon('next_send')}</Button>
              </TableHead>
              <TableHead>
                <Button variant="ghost" onClick={() => onSort('status')}>Status {getSortIcon('status')}</Button>
              </TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {prospects.map((prospect) => (
              <TableRow key={prospect.id}>
                <TableCell className="px-4"><Checkbox /></TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <ProspectAvatar
                      initials={prospect.avatar_initials}
                      name={prospect.full_name}
                    />
                    <div>
                      <div className="font-semibold">{prospect.full_name}</div>
                      <div className="text-xs text-gray-500">{prospect.email}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{prospect.stage}</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="flex items-center gap-1"><Eye className="w-4 h-4 text-gray-400" /> {prospect.opens_count}</div>
                    <div className="flex items-center gap-1"><MousePointerClick className="w-4 h-4 text-gray-400" /> {prospect.clicks_count}</div>
                    <div className="flex items-center gap-1"><Reply className="w-4 h-4 text-gray-400" /> {prospect.replies_count}</div>
                  </div>
                </TableCell>
                <TableCell>
                  {prospect.next_send ? format(new Date(prospect.next_send), 'PP') : '-'}
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">{prospect.status}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View prospect details</DropdownMenuItem>
                      <DropdownMenuItem>Edit prospect</DropdownMenuItem>
                      <DropdownMenuItem>Pause prospect</DropdownMenuItem>
                      <DropdownMenuItem>Move to another stage</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
