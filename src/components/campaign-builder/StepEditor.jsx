import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { GripVertical, Pencil } from 'lucide-react';

export default function StepEditor({ stepNumber, delayDays, subject }) {
  return (
    <Card className="bg-white border-gray-200 shadow-sm">
      <CardContent className="p-4 flex items-center gap-4">
        <div className="flex flex-col items-center">
          <div className="w-8 h-8 rounded-full bg-blue-100 border border-blue-200 flex items-center justify-center text-blue-700 font-semibold text-sm">
            {stepNumber}
          </div>
          {delayDays > 0 && (
            <div className="text-xs text-gray-500 mt-1 whitespace-nowrap">
              +{delayDays} days
            </div>
          )}
        </div>
        <div className="flex-1">
          <div className="font-medium text-sm">Subject: {subject}</div>
        </div>
        <Button variant="ghost" size="icon">
          <Pencil className="w-4 h-4 text-gray-500" />
        </Button>
        <Button variant="ghost" size="icon" className="cursor-move">
          <GripVertical className="w-4 h-4 text-gray-400" />
        </Button>
      </CardContent>
    </Card>
  );
}