import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Users, TrendingUp, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DeliverabilityCard() {
  return (
    <Card className="bg-white/70 backdrop-blur-sm shadow-lg border-gray-200/80 overflow-hidden">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="flex items-center gap-3 text-lg">
              <span className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                <Shield className="w-5 h-5 text-green-600" />
              </span>
              Enterprise-Grade Inbox Deliverability
            </CardTitle>
            <p className="text-sm text-gray-500 mt-1 pl-11">Powered by Toastify's infrastructure</p>
          </div>
          <Badge variant="outline" className="bg-purple-100 text-purple-700 border-purple-200">Premium Feature</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <motion.div className="text-center" whileHover={{ scale: 1.05 }}>
            <div className="w-16 h-16 mx-auto mb-3 bg-green-100 rounded-full flex items-center justify-center ring-4 ring-green-500/10">
              <Shield className="w-8 h-8 text-green-600" />
            </div>
            <div className="font-bold text-3xl text-green-600">98.7%</div>
            <div className="font-medium text-gray-900">Inbox Delivery</div>
            <p className="text-sm text-gray-500 mt-1">Pre-warmed domains ensure your emails reach the primary inbox.</p>
          </motion.div>
          
          <motion.div className="text-center" whileHover={{ scale: 1.05 }}>
            <div className="w-16 h-16 mx-auto mb-3 bg-blue-100 rounded-full flex items-center justify-center ring-4 ring-blue-500/10">
              <Users className="w-8 h-8 text-blue-600" />
            </div>
            <div className="font-bold text-3xl text-blue-600">500+</div>
            <div className="font-medium text-gray-900">Rotating Senders</div>
            <p className="text-sm text-gray-500 mt-1">Multiple authenticated senders distribute email volume safely.</p>
          </motion.div>
          
          <motion.div className="text-center" whileHover={{ scale: 1.05 }}>
            <div className="w-16 h-16 mx-auto mb-3 bg-purple-100 rounded-full flex items-center justify-center ring-4 ring-purple-500/10">
              <TrendingUp className="w-8 h-8 text-purple-600" />
            </div>
            <div className="font-bold text-3xl text-purple-600">3.2x</div>
            <div className="font-medium text-gray-900">Better Response</div>
            <p className="text-sm text-gray-500 mt-1">Higher engagement rates vs. standard email providers.</p>
          </motion.div>
        </div>
        
        <div className="bg-green-50/50 border border-green-200 rounded-lg p-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span className="text-sm text-green-800">All systems operational | SPF, DKIM, and DMARC authenticated</span>
          </div>
          <div className="flex gap-2">
            <Badge className="bg-green-600">Active</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}