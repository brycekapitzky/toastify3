import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";
import { motion } from 'framer-motion';

export default function KpiCard({ title, value, icon: Icon, trend, trendDirection, color }) {
  const isPositive = trendDirection === 'positive';
  const trendColor = isPositive ? 'text-green-600' : 'text-red-600';

  return (
    <motion.div whileHover={{ y: -5, transition: { duration: 0.2 } }}>
      <Card className="bg-white/70 backdrop-blur-sm shadow-sm border-gray-200/80 hover:shadow-lg transition-shadow duration-300">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-600">{title}</CardTitle>
          <Icon className={`h-5 w-5 ${color || 'text-gray-400'}`} />
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-gray-900">{value}</div>
          <div className="flex items-center text-xs text-gray-500">
            <div className={`flex items-center ${trendColor}`}>
              {isPositive ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
              <span>{trend}</span>
            </div>
            <span className="ml-1">from last month</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}