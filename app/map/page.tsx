"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Tooltip, 
  TooltipContent, 
  TooltipProvider, 
  TooltipTrigger 
} from "@/components/ui/tooltip"
import { Skeleton } from "@/components/ui/skeleton"

// Mock data for map locations
const mockLocations = [
  { id: 1, lat: 40.7128, lng: -74.0060, name: "Alex Johnson", xp: 1250, country: "USA", level: 5 },
  { id: 2, lat: 51.5074, lng: -0.1278, name: "Sam Wilson", xp: 1120, country: "UK", level: 4 },
  { id: 3, lat: 35.6895, lng: 139.6917, name: "Taylor Reed", xp: 980, country: "Japan", level: 4 },
  { id: 4, lat: 48.8566, lng: 2.3522, name: "Jordan Lee", xp: 890, country: "France", level: 3 },
  { id: 5, lat: -33.8688, lng: 151.2093, name: "Casey Smith", xp: 820, country: "Australia", level: 3 },
  { id: 6, lat: 55.7558, lng: 37.6176, name: "Morgan Chen", xp: 760, country: "Russia", level: 3 },
  { id: 7, lat: -23.5505, lng: -46.6333, name: "Riley Brown", xp: 710, country: "Brazil", level: 3 },
  { id: 8, lat: 19.4326, lng: -99.1332, name: "Quinn Davis", xp: 680, country: "Mexico", level: 2 },
  { id: 9, lat: 39.9042, lng: 116.4074, name: "Peyton Miller", xp: 650, country: "China", level: 2 },
  { id: 10, lat: 52.5200, lng: 13.4050, name: "Drew Wilson", xp: 620, country: "Germany", level: 2 },
]

export default function MapPage() {
  const [activeFilters, setActiveFilters] = useState({
    level: "all",
    xpRange: "all",
    category: "all",
    activeOnly: false
  })
  
  const [centerOnMe, setCenterOnMe] = useState(false)
  const [totalBuilders, setTotalBuilders] = useState(1240)
  const [countriesRepresented, setCountriesRepresented] = useState(72)
  const [locationPermission, setLocationPermission] = useState<"granted" | "denied" | "prompt">("prompt")
  const [showOnboarding, setShowOnboarding] = useState(true)
  const [selectedUser, setSelectedUser] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)

  // Simulate map initialization
  useEffect(() => {
    // Check location permission
    if (navigator.permissions) {
      navigator.permissions.query({ name: "geolocation" as any }).then((result) => {
        setLocationPermission(result.state)
      })
    }
  }, [])

  const handleCenterOnMe = () => {
    if (locationPermission === "denied") {
      alert("Location access denied. Please enable location services in your browser settings to center on your location.")
      return
    }
    
    if (locationPermission === "prompt") {
      // Request location permission
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocationPermission("granted")
          setCenterOnMe(true)
          alert("Centering on your location...")
        },
        (error) => {
          setLocationPermission("denied")
          alert("Unable to get your location. Please enable location services in your browser settings.")
        }
      )
    } else {
      setCenterOnMe(true)
      alert("Centering on your location...")
    }
  }

  const handleFilterChange = (filterName: string, value: string | boolean) => {
    setIsLoading(true)
    setActiveFilters(prev => ({ ...prev, [filterName]: value }))
    
    // Simulate API call delay
    setTimeout(() => {
      setIsLoading(false)
    }, 500)
  }

  const handlePinClick = (user: any) => {
    setSelectedUser(user)
  }

  const closeUserProfile = () => {
    setSelectedUser(null)
  }

  return (
    <div className="min-h-screen bg-[#F7F5F3] p-4 md:p-8">
      {showOnboarding && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <Card className="max-w-md w-full">
            <CardHeader>
              <CardTitle className="text-[#37322F]">Explore Builders Around the World</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[#605A57] mb-4">
                Click any pin on the map to view builder profiles. Use filters to find builders by level, XP, or category.
              </p>
              <div className="flex gap-2">
                <Button 
                  className="bg-[#37322F] hover:bg-[#37322F]/90 text-white"
                  onClick={() => setShowOnboarding(false)}
                >
                  Got it!
                </Button>
                <Button 
                  variant="outline" 
                  className="border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
                  onClick={() => setShowOnboarding(false)}
                >
                  Don't show again
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {selectedUser && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="max-w-md w-full">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-[#37322F]">Builder Profile</CardTitle>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={closeUserProfile}
              >
                ✕
              </Button>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-[#E0DEDB]"></div>
                <div>
                  <h3 className="font-semibold text-[#37322F] text-lg">{selectedUser.name}</h3>
                  <p className="text-[#605A57]">Level {selectedUser.level} • {selectedUser.country}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center p-3 bg-[#F7F5F3] rounded-lg">
                  <div className="text-xl font-bold text-[#37322F]">{selectedUser.xp.toLocaleString()}</div>
                  <div className="text-sm text-[#605A57]">XP</div>
                </div>
                <div className="text-center p-3 bg-[#F7F5F3] rounded-lg">
                  <div className="text-xl font-bold text-[#37322F]">24</div>
                  <div className="text-sm text-[#605A57]">Projects</div>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button className="flex-1 bg-[#37322F] hover:bg-[#37322F]/90 text-white">
                  View Full Profile
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1 border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
                >
                  Follow
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#37322F] mb-2">Global Builder Map</h1>
          <p className="text-[#605A57]">Discover builders from around the world</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Panel */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="border border-[#E0DEDB]">
              <CardHeader>
                <CardTitle className="text-[#37322F]">Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-[#37322F] mb-2 block">Level</label>
                  <Select 
                    value={activeFilters.level} 
                    onValueChange={(value) => handleFilterChange("level", value)}
                  >
                    <SelectTrigger className="border-[#E0DEDB]">
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Levels</SelectItem>
                      <SelectItem value="1">Level 1-2</SelectItem>
                      <SelectItem value="2">Level 3-4</SelectItem>
                      <SelectItem value="3">Level 5+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-[#37322F] mb-2 block">XP Range</label>
                  <Select 
                    value={activeFilters.xpRange} 
                    onValueChange={(value) => handleFilterChange("xpRange", value)}
                  >
                    <SelectTrigger className="border-[#E0DEDB]">
                      <SelectValue placeholder="Select XP range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All XP Ranges</SelectItem>
                      <SelectItem value="0-500">0 - 500 XP</SelectItem>
                      <SelectItem value="500-1000">500 - 1000 XP</SelectItem>
                      <SelectItem value="1000+">1000+ XP</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-[#37322F] mb-2 block">Category</label>
                  <Select 
                    value={activeFilters.category} 
                    onValueChange={(value) => handleFilterChange("category", value)}
                  >
                    <SelectTrigger className="border-[#E0DEDB]">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="product">Product Builders</SelectItem>
                      <SelectItem value="ai">AI</SelectItem>
                      <SelectItem value="design">Design</SelectItem>
                      <SelectItem value="web">Web Development</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="active-only"
                    checked={activeFilters.activeOnly}
                    onChange={(e) => handleFilterChange("activeOnly", e.target.checked)}
                    className="rounded border-[#E0DEDB] text-[#37322F] focus:ring-[#37322F]"
                  />
                  <label htmlFor="active-only" className="text-sm text-[#37322F]">
                    Show Only Active Builders
                  </label>
                </div>
              </CardContent>
            </Card>
            
            {/* Quick Stats */}
            <Card className="border border-[#E0DEDB]">
              <CardHeader>
                <CardTitle className="text-[#37322F]">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-[#605A57]">Total Builders</span>
                    <span className="font-semibold text-[#37322F]">{totalBuilders.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#605A57]">Countries</span>
                    <span className="font-semibold text-[#37322F]">{countriesRepresented}</span>
                  </div>
                  <Button 
                    className="w-full bg-[#37322F] hover:bg-[#37322F]/90 text-white"
                    onClick={handleCenterOnMe}
                  >
                    Center on Me
                  </Button>
                  
                  {locationPermission === "denied" && (
                    <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <p className="text-sm text-yellow-800">
                        Enable location to see yourself on the map. 
                        <button 
                          className="ml-1 text-yellow-800 font-medium underline"
                          onClick={() => {
                            // In a real app, this would open browser settings
                            alert("Please enable location services in your browser settings")
                          }}
                        >
                          Learn how
                        </button>
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
            
            {/* Compare Regions */}
            <Card className="border border-[#E0DEDB]">
              <CardHeader>
                <CardTitle className="text-[#37322F]">Compare Regions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-[#605A57] mb-4">
                  Click on a region to see top builders from that area
                </p>
                <div className="space-y-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
                    onClick={() => alert("Showing top builders in North America")}
                  >
                    North America
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
                    onClick={() => alert("Showing top builders in Europe")}
                  >
                    Europe
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
                    onClick={() => alert("Showing top builders in Asia")}
                  >
                    Asia
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Interactive Map */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl border border-[#E0DEDB] shadow-sm h-[600px] relative overflow-hidden">
              {isLoading && (
                <div className="absolute inset-0 bg-white/80 z-10 flex items-center justify-center">
                  <div className="h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent"></div>
                </div>
              )}
              
              {/* Map placeholder - in a real implementation this would be Leaflet or Mapbox */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-green-100">
                {/* World map outline */}
                <div className="absolute inset-4 border-2 border-[#37322F]/20 rounded-lg"></div>
                
                {/* Mock pins */}
                {mockLocations.map((location, index) => (
                  <div 
                    key={location.id}
                    className="absolute w-4 h-4 rounded-full bg-[#37322F] border-2 border-white cursor-pointer hover:scale-125 transition-transform duration-200 animate-pop-in"
                    style={{
                      left: `${20 + (index * 8)}%`,
                      top: `${30 + (index % 3) * 15}%`,
                      animationDelay: `${index * 0.1}s`
                    }}
                    title={`${location.name} (${location.xp} XP)`}
                    onClick={() => handlePinClick(location)}
                  >
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-[#37322F] text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                      {location.name} - {location.country}
                      <div className="text-xs">Level {location.level} • {location.xp} XP</div>
                    </div>
                  </div>
                ))}
                
                {/* Clustered pins for demonstration */}
                <div 
                  className="absolute w-8 h-8 rounded-full bg-[#37322F] border-2 border-white cursor-pointer hover:scale-110 transition-transform duration-200 flex items-center justify-center text-white text-xs font-bold"
                  style={{
                    left: "70%",
                    top: "40%",
                  }}
                  onClick={() => alert("25 builders in this region")}
                  title="25 builders in this region"
                >
                  25
                </div>
                
                {/* Map controls */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="bg-white border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5 w-8 h-8 p-0"
                  >
                    +
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="bg-white border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5 w-8 h-8 p-0"
                  >
                    -
                  </Button>
                </div>
              </div>
              
              {/* Map legend */}
              <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur-sm p-3 rounded-lg border border-[#E0DEDB]">
                <div className="text-sm font-medium text-[#37322F] mb-2">Legend</div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded-full bg-[#37322F]"></div>
                  <span>Builder Location</span>
                </div>
                <div className="flex items-center gap-2 text-xs mt-1">
                  <div className="w-6 h-6 rounded-full bg-[#37322F] flex items-center justify-center text-white text-xs font-bold">
                    25
                  </div>
                  <span>Clustered Builders</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}