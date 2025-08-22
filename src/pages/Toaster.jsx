
import React, { useState, useEffect } from "react";
import { Prospect } from "@/api/entities";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Mail, Upload } from "lucide-react";
import StageTab from "../components/toaster/StageTab";
import ProspectTable from "../components/toaster/ProspectTable";

const stageInfo = {
  Cold: {
    title: "Cold Prospects",
    subtitle: "New prospects with no engagement yet"
  },
  Warming: {
    title: "Warming Prospects", 
    subtitle: "Prospects showing initial interest (1–2 opens/clicks)"
  },
  Interested: {
    title: "Interested Prospects",
    subtitle: "Prospects with moderate engagement (3+ opens/clicks)"
  },
  "Hot Lead": {
    title: "Hot Leads",
    subtitle: "Highly engaged prospects ready for sales handoff"
  },
  "Very Hot": {
    title: "Very Hot Prospects",
    subtitle: "Maximum engagement, immediate sales priority"
  }
};

const stageColors = {
  Cold: 'blue',
  Warming: 'orange',
  Interested: 'yellow',
  'Hot Lead': 'red',
  'Very Hot': 'purple',
};

export default function Toaster() {
  const [prospects, setProspects] = useState([]);
  const [filteredProspects, setFilteredProspects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeStage, setActiveStage] = useState("Cold");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState("full_name");
  const [sortDirection, setSortDirection] = useState("asc");
  const [stageCounts, setStageCounts] = useState({});

  useEffect(() => {
    loadProspects();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [prospects, activeStage, searchQuery, sortField, sortDirection]);

  const loadProspects = async () => {
    setIsLoading(true);
    const data = await Prospect.list("-created_date");
    setProspects(data);
    
    // Calculate stage counts
    const counts = data.reduce((acc, prospect) => {
      acc[prospect.stage] = (acc[prospect.stage] || 0) + 1;
      return acc;
    }, {});
    setStageCounts(counts);
    
    setIsLoading(false);
  };

  const applyFilters = () => {
    let filtered = prospects.filter(prospect => prospect.stage === activeStage);
    
    if (searchQuery) {
      filtered = filtered.filter(prospect => 
        prospect.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prospect.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prospect.company.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort
    filtered.sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      
      if (sortField === 'last_engagement' || sortField === 'next_send') {
        aVal = aVal ? new Date(aVal) : new Date(0);
        bVal = bVal ? new Date(bVal) : new Date(0);
      }
      
      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }
      
      if (sortDirection === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    setFilteredProspects(filtered);
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const currentStageInfo = stageInfo[activeStage];

  return (
    <div className="p-6 bg-gray-50/50">
      <div className="mx-auto">
        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900">{currentStageInfo.title}</h2>
            <p className="text-gray-600 mt-1">{currentStageInfo.subtitle}</p>
            
            {/* Search Bar */}
            <div className="relative mt-4 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <Input 
                placeholder="Search prospects..." 
                className="pl-9 bg-white"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" className="bg-white">
              <Mail className="w-4 h-4 mr-2" />
              Check Email Copy
            </Button>
          </div>
        </div>

        {/* Stage Tabs */}
        <div className="flex gap-2 mb-6 bg-white p-2 rounded-lg border">
          {Object.keys(stageInfo).map(stage => (
            <StageTab 
              key={stage}
              stage={stage}
              count={stageCounts[stage] || 0}
              isActive={activeStage === stage}
              onClick={setActiveStage}
              color={stageColors[stage]}
            />
          ))}
        </div>

        {/* Prospects Table */}
        <ProspectTable 
          prospects={filteredProspects}
          onSort={handleSort}
          sortField={sortField}
          sortDirection={sortDirection}
        />
      </div>
    </div>
  );
}
