
import React, { useState, useEffect, useCallback } from "react";
import { Contact } from "@/api/entities";
import FilterSidebar from "../components/database/FilterSidebar";
import ContactTable from "../components/database/ContactTable";
import { Search, SlidersHorizontal, ListFilter, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { debounce } from 'lodash';

const QuickFilters = () => (
  <Card>
    <CardContent className="p-4">
      <h3 className="font-semibold mb-3">Quick filters</h3>
      <div className="grid grid-cols-2 gap-x-8 gap-y-4">
        <div>
          <h4 className="text-sm font-medium mb-2">Locations</h4>
          <div className="flex gap-2 flex-wrap">
            <Badge variant="secondary">United States</Badge>
            <Badge variant="secondary">Canada</Badge>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-medium mb-2">Email Status</h4>
          <div className="flex gap-2 flex-wrap">
            <Badge variant="secondary">Verified</Badge>
            <Badge variant="secondary">Unverified</Badge>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-medium mb-2">Job Titles</h4>
          <div className="flex gap-2 flex-wrap">
            <Badge variant="secondary">founder</Badge>
            <Badge variant="secondary">sales manager</Badge>
            <Badge variant="secondary">marketing director</Badge>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-medium mb-2">Industry</h4>
          <div className="flex gap-2 flex-wrap">
            <Badge variant="secondary">information technology & services</Badge>
            <Badge variant="secondary">marketing & advertising</Badge>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
);

export default function B2BDatabase() {
  const [contacts, setContacts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    jobTitles: [],
    managementLevels: [],
    company: '',
    location: '',
    companySize_gte: 50,
    companySize_lte: 250,
    industry: '',
    foundedYear: '',
    revenue: '',
    technologies: []
  });

  const loadContacts = useCallback(async (currentFilters) => {
    setIsLoading(true);
    
    // This is where you would build your API query
    const apiQuery = { ...currentFilters };
    // For demonstration, we'll use the SDK's filter method
    // In a real API, you'd serialize `apiQuery` into URL params
    
    // A simple mapping for demonstration. A real implementation might be more complex.
    const sdkFilter = {};
    if(apiQuery.company) sdkFilter.company_name = apiQuery.company;
    if(apiQuery.location) sdkFilter.company_location = apiQuery.location;
    if(apiQuery.industry) sdkFilter.industry = apiQuery.industry;
    
    console.log("Preparing to fetch with filters:", sdkFilter);

    const data = await Contact.filter(sdkFilter, "-created_date", 25);

    // Manual client-side filtering for search demo
    const finalData = apiQuery.search
      ? data.filter(c => 
          c.full_name.toLowerCase().includes(apiQuery.search.toLowerCase()) ||
          c.company_name.toLowerCase().includes(apiQuery.search.toLowerCase())
        )
      : data;

    setContacts(finalData);
    setIsLoading(false);
  }, []);
  
  const debouncedLoadContacts = useCallback(debounce(loadContacts, 500), [loadContacts]);

  useEffect(() => {
    debouncedLoadContacts(filters);
  }, [filters, debouncedLoadContacts]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="flex h-full bg-gray-50">
      <div className={`
        ${isSidebarOpen ? 'block' : 'hidden'}
        md:block w-80 fixed md:relative h-full bg-white z-20 md:z-auto border-r
      `}>
        <FilterSidebar filters={filters} onFilterChange={handleFilterChange} />
      </div>

      <div className="flex-1 flex flex-col p-4 md:p-6 overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center gap-4 mb-4">
            <Button variant="outline" size="icon" className="md:hidden" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
              <Menu className="w-4 h-4" />
            </Button>
            <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <Input 
                  placeholder="Search people & companies..." 
                  className="pl-9" 
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                />
            </div>
            <Button variant="outline"><SlidersHorizontal className="w-4 h-4 mr-2" /> All Filters</Button>
            <Button variant="outline"><ListFilter className="w-4 h-4 mr-2" /> Sort</Button>
        </div>
        
        {/* Quick filters and recently searched */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-3">Recently searched</h3>
              <div className="p-3 border rounded-md hover:bg-gray-50 cursor-pointer">
                <p className="text-sm">1 Filter</p>
                <p className="text-gray-600 text-sm">Company: Next.js</p>
              </div>
            </CardContent>
          </Card>
          <QuickFilters />
        </div>

        {/* Contacts Table */}
        <div className="flex-1 overflow-auto">
          <ContactTable contacts={contacts} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}
