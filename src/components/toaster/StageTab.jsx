import React from 'react';
import { Badge } from "@/components/ui/badge";

export default function StageTab({ stage, count, isActive, onClick, color }) {

  const colorClasses = {
    active: {
      blue: 'bg-blue-100 text-blue-700 border-2 border-blue-200',
      orange: 'bg-orange-100 text-orange-700 border-2 border-orange-200',
      yellow: 'bg-yellow-100 text-yellow-700 border-2 border-yellow-200',
      red: 'bg-red-100 text-red-700 border-2 border-red-200',
      purple: 'bg-purple-100 text-purple-700 border-2 border-purple-200',
    },
    badge: {
      blue: 'bg-blue-200 text-blue-800',
      orange: 'bg-orange-200 text-orange-800',
      yellow: 'bg-yellow-200 text-yellow-800',
      red: 'bg-red-200 text-red-800',
      purple: 'bg-purple-200 text-purple-800',
    }
  };

  return (
    <button
      onClick={() => onClick(stage)}
      className={`
        px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 flex items-center gap-2
        ${isActive 
          ? colorClasses.active[color] || colorClasses.active.blue
          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
        }
      `}
    >
      <span>{stage}</span>
      <Badge 
        variant="secondary" 
        className={`text-xs ${isActive ? colorClasses.badge[color] || colorClasses.badge.blue : 'bg-gray-200 text-gray-700'}`}
      >
        {count}
      </Badge>
    </button>
  );
}