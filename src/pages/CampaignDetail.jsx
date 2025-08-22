import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ArrowLeft, Play, Pause, MoreHorizontal } from 'lucide-react';
import AnalyticsTab from '../components/campaign-detail/AnalyticsTab';
import LeadsTab from '../components/campaign-detail/LeadsTab';
import SequencesTab from '../components/campaign-detail/SequencesTab';
import OptionsTab from '../components/campaign-detail/OptionsTab';

const tabs = [
  { id: 'analytics', name: 'Analytics' },
  { id: 'leads', name: 'Leads' },
  { id: 'sequences', name: 'Sequences' },
  { id: 'options', name: 'Options' }
];

const statusStyles = {
  Active: 'bg-green-100 text-green-800 border-green-200',
  Paused: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  Completed: 'bg-blue-100 text-blue-800 border-blue-200',
  Draft: 'bg-gray-100 text-gray-800 border-gray-200',
};

export default function CampaignDetail() {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('analytics');
  const [campaign, setCampaign] = useState({
    id: 1,
    name: 'DealForce Alpha Campaign',
    status: 'Active',
    total_prospects: 1247,
    sequence_started: 1123,
    open_rate: 28.5,
    click_rate: 4.2,
    reply_rate: 6.8,
    positive_reply_rate: 3.1,
    opportunities: 12,
    created_date: '2024-12-15T10:00:00Z'
  });

  const toggleCampaignStatus = () => {
    const newStatus = campaign.status === 'Active' ? 'Paused' : 'Active';
    setCampaign(prev => ({ ...prev, status: newStatus }));
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'analytics':
        return <AnalyticsTab campaign={campaign} />;
      case 'leads':
        return <LeadsTab campaign={campaign} />;
      case 'sequences':
        return <SequencesTab campaign={campaign} />;
      case 'options':
        return <OptionsTab campaign={campaign} />;
      default:
        return <AnalyticsTab campaign={campaign} />;
    }
  };

  return (
    <div className="bg-gray-50/50 min-h-full">
      <div className="max-w-7xl mx-auto p-6">
        {/* Campaign Header */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to={createPageUrl("AllCampaigns")}>
                <Button variant="outline" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Campaigns
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{campaign.name}</h1>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline" className={statusStyles[campaign.status]}>
                    {campaign.status}
                  </Badge>
                  <span className="text-sm text-gray-500">
                    {campaign.total_prospects.toLocaleString()} prospects
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button 
                onClick={toggleCampaignStatus}
                className={campaign.status === 'Active' ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-green-600 hover:bg-green-700'}
              >
                {campaign.status === 'Active' ? (
                  <>
                    <Pause className="w-4 h-4 mr-2" />
                    Pause Campaign
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Resume Campaign
                  </>
                )}
              </Button>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Duplicate Campaign</DropdownMenuItem>
                  <DropdownMenuItem>Export Data</DropdownMenuItem>
                  <DropdownMenuItem>Campaign Settings</DropdownMenuItem>
                  <DropdownMenuItem className="text-red-600">Delete Campaign</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="bg-white rounded-lg border border-gray-200 mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200
                    ${activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }
                  `}
                >
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>
          
          {/* Tab Content */}
          <div className="p-6">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  );
}