import React from 'react';
import { Badge } from '@/components/ui/badge';

const NavItem = ({ label, count, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-medium flex justify-between items-center transition-colors
      ${isActive ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}
  >
    <span>{label}</span>
    {count > 0 && (
      <Badge variant="secondary" className={isActive ? 'bg-blue-200 text-blue-800' : ''}>
        {count}
      </Badge>
    )}
  </button>
);

export default function CrmSidebar({ selectedCategory, onSelectCategory, counts }) {
  const navItems = ['Interested', 'Follow Up', 'Needs Info'];

  return (
    <div className="w-64 border-r border-gray-200 bg-white flex flex-col h-full p-4">
      <h2 className="text-lg font-bold mb-4">Inbox</h2>
      <nav className="space-y-1">
        {navItems.map(item => (
          <NavItem 
            key={item}
            label={item}
            count={counts[item] || 0}
            isActive={selectedCategory === item}
            onClick={() => onSelectCategory(item)}
          />
        ))}
      </nav>
    </div>
  );
}