
import React, { useState, useEffect } from "react";
import { Campaign } from "@/api/entities";
import { Plus, Users, Mail, MessageSquare, Heart, TrendingUp, Search, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import KpiCard from "../components/all-campaigns/KpiCard";
import CampaignsTable from "../components/all-campaigns/CampaignsTable";
import { motion } from "framer-motion";

export default function AllCampaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    loadCampaigns();
  }, []);

  const loadCampaigns = async () => {
    setIsLoading(true);
    const data = await Campaign.list("-last_activity");
    setCampaigns(data);
    setIsLoading(false);
  };
  
  const filteredCampaigns = campaigns.filter(c => filter === 'All' || c.status === filter);

  const kpiData = [
    { title: "Total Prospects", value: "9,999", icon: Users, trend: "+12%", trendDirection: "positive", color: "text-blue-500" },
    { title: "Emails Sent", value: "6,434", icon: Mail, trend: "+8%", trendDirection: "positive", color: "text-green-500" },
    { title: "Total Replies", value: "392", icon: MessageSquare, trend: "+15%", trendDirection: "positive", color: "text-orange-500" },
    { title: "Interested", value: "94", icon: Heart, trend: "+22%", trendDirection: "positive", color: "text-red-500" },
    { title: "Avg Reply Rate", value: "5.2%", icon: TrendingUp, trend: "-2%", trendDirection: "negative", color: "text-purple-500" },
  ];

  return (
    <motion.div 
      className="bg-transparent"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-screen-xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div>
            {/* Title is now in Layout */}
          </div>
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <Badge variant="outline" className="text-green-700 bg-green-50/50 border-green-200 shadow-sm flex-shrink-0">$50 Credits Available</Badge>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all w-full sm:w-auto">
              <Plus className="w-4 h-4 mr-2" />
              New Campaign
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8"
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {kpiData.map((kpi, index) => (
            <motion.div key={index} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
              <KpiCard {...kpi} />
            </motion.div>
          ))}
        </motion.div>
        
        {/* Filters/Search */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
            <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input placeholder="Search campaigns..." className="pl-9 bg-white/70 backdrop-blur-sm" />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="bg-white/70 backdrop-blur-sm">More Filters</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuRadioGroup value={filter} onValueChange={setFilter}>
                  <DropdownMenuRadioItem value="All">All</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="Active">Active</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="Paused">Paused</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="Completed">Completed</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="Draft">Draft</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
        </div>

        {/* Campaign Table */}
        <CampaignsTable campaigns={filteredCampaigns} />
      </div>
    </motion.div>
  );
}
