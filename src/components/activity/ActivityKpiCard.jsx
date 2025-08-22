
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function ActivityKpiCard({ title, value, trend, trendType, icon: Icon, color }) {
  const isPositive = trendType === 'positive';
  const trendColor = isPositive ? 'text-green-600' : 'text-red-600';
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;

  return (
    <Card className="bg-white/70 backdrop-blur-sm shadow-sm border-gray-200/80 hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-gray-600">{title}</CardTitle>
        <Icon className={`h-5 w-5 ${color || 'text-gray-400'}`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-gray-900">{value}</div>
        <div className="flex items-center text-xs">
          {trendType && (
            <div className={`flex items-center ${trendColor}`}>
              <TrendIcon className="w-3 h-3 mr-1" />
              <span>{trend}</span>
            </div>
          )}
          {!trendType && <span className="text-green-600">{trend}</span>}
        </div>
      </CardContent>
    </Card>
  );
}
