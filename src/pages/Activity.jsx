import React, { useState, useEffect } from "react";
import { Activity } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Mail, MessageSquare, UserPlus, Calendar } from "lucide-react";
import ActivityKpiCard from "../components/activity/ActivityKpiCard";
import ActivityItem from "../components/activity/ActivityItem";
import { motion } from "framer-motion";

export default function ActivityPage() {
  const [activities, setActivities] = useState([]);
  const [filteredActivities, setFilteredActivities] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    loadActivities();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [activities, activeFilter, searchQuery]);

  const loadActivities = async () => {
    setIsLoading(true);
    const data = await Activity.list("-timestamp", 50);
    setActivities(data);
    setIsLoading(false);
  };

  const applyFilters = () => {
    let filtered = activities;
    
    if (activeFilter !== "All") {
      filtered = filtered.filter(activity => activity.category === activeFilter);
    }
    
    if (searchQuery) {
      filtered = filtered.filter(activity => 
        activity.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        activity.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (activity.actor_name && activity.actor_name.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    setFilteredActivities(filtered);
  };

  const filterOptions = ["All", "Emails", "Replies", "Campaigns", "System"];

  const kpiData = [
    { title: "Emails Today", value: "342", trend: "+23% from yesterday", trendType: "positive", icon: Mail, color: "text-blue-500" },
    { title: "Replies Today", value: "18", trend: "+12% from yesterday", trendType: "positive", icon: MessageSquare, color: "text-green-500" },
    { title: "New Prospects", value: "89", trend: "+4% from yesterday", trendType: "positive", icon: UserPlus, color: "text-purple-500" },
    { title: "Meetings Today", value: "3", trend: "All confirmed", icon: Calendar, color: "text-orange-500" },
  ];

  return (
    <div className="p-6 bg-transparent">
      <div className="max-w-7xl mx-auto">
        {/* Header - Handled by Layout */}

        {/* KPI Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {kpiData.map((kpi, index) => (
             <motion.div key={index} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
               <ActivityKpiCard {...kpi} />
             </motion.div>
          ))}
        </motion.div>

        {/* Filters and Search */}
        <div className="bg-white/70 backdrop-blur-sm rounded-lg border border-gray-200/80 p-4 mb-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <Input 
                  placeholder="Search activities..." 
                  className="pl-9 bg-white/80"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <div className="flex items-center gap-2">
                {filterOptions.map((filter) => (
                  <Button
                    key={filter}
                    variant={activeFilter === filter ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveFilter(filter)}
                    className={`${
                      activeFilter === filter 
                        ? "bg-blue-600 text-white shadow" 
                        : "bg-white text-gray-600 hover:bg-gray-100"
                    } transition-all`}
                  >
                    {filter}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Activity Feed */}
        <motion.div 
          className="bg-white/70 backdrop-blur-sm rounded-lg border border-gray-200/80 shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="p-4 border-b border-gray-200/80">
            <h3 className="font-semibold text-gray-900">Recent Activity</h3>
            <p className="text-sm text-gray-500">Real-time updates on your campaigns and outreach</p>
          </div>
          
          <div className="divide-y divide-gray-100/80">
            {isLoading ? (
              <div className="p-8 text-center text-gray-500">Loading activities...</div>
            ) : filteredActivities.length > 0 ? (
              filteredActivities.map((activity, index) => (
                 <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                   <ActivityItem activity={activity} />
                 </motion.div>
              ))
            ) : (
              <div className="p-8 text-center text-gray-500">No activities found</div>
            )}
          </div>
          
          {!isLoading && filteredActivities.length > 0 && (
            <div className="p-4 border-t border-gray-200/80 text-center">
              <Button variant="outline" className="bg-white/80">
                Load More Activities →
              </Button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}