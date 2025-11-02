"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { 
  Tooltip, 
  TooltipContent, 
  TooltipProvider, 
  TooltipTrigger 
} from "@/components/ui/tooltip"
import { Skeleton } from "@/components/ui/skeleton"

// Mock data for search results
const mockUsers = [
  { id: 1, name: "Alex Johnson", avatar: "", xp: 1250, streak: 15, followers: 420, isFollowing: false },
  { id: 2, name: "Sam Wilson", avatar: "", xp: 1120, streak: 12, followers: 380, isFollowing: true },
  { id: 3, name: "Taylor Reed", avatar: "", xp: 980, streak: 22, followers: 320, isFollowing: false },
  { id: 4, name: "Jordan Lee", avatar: "", xp: 890, streak: 8, followers: 290, isFollowing: false },
  { id: 5, name: "Casey Smith", avatar: "", xp: 820, streak: 18, followers: 270, isFollowing: true },
  { id: 6, name: "Morgan Chen", avatar: "", xp: 760, streak: 5, followers: 240, isFollowing: false },
  { id: 7, name: "Riley Brown", avatar: "", xp: 710, streak: 10, followers: 220, isFollowing: false },
  { id: 8, name: "Quinn Davis", avatar: "", xp: 680, streak: 7, followers: 200, isFollowing: true },
]

const mockProjects = [
  { id: 1, name: "Builder Community Platform", builder: "Alex Johnson", upvotes: 1240, category: "Web Development", waitlist: 85 },
  { id: 2, name: "AI-Powered Design Tool", builder: "Sam Wilson", upvotes: 890, category: "AI", waitlist: 120 },
  { id: 3, name: "Product Hunt Clone", builder: "Taylor Reed", upvotes: 2100, category: "Product", waitlist: 210 },
  { id: 4, name: "Developer Analytics Dashboard", builder: "Jordan Lee", upvotes: 750, category: "Data Science", waitlist: 65 },
  { id: 5, name: "Mobile App Builder", builder: "Casey Smith", upvotes: 1420, category: "Mobile", waitlist: 95 },
  { id: 6, name: "Code Collaboration Platform", builder: "Morgan Chen", upvotes: 680, category: "DevOps", waitlist: 45 },
  { id: 7, name: "UI Component Library", builder: "Riley Brown", upvotes: 930, category: "UI/UX", waitlist: 75 },
  { id: 8, name: "Blockchain Explorer", builder: "Quinn Davis", upvotes: 540, category: "Blockchain", waitlist: 30 },
]

const mockRecentSearches = [
  "Web Development",
  "AI Projects",
  "Design Tools",
  "Mobile Apps"
]

const mockTrendingSearches = [
  "Next.js",
  "React",
  "Vue.js",
  "Blockchain",
  "Machine Learning"
]

const categories = [
  "All Categories",
  "Web Development",
  "AI",
  "Design",
  "Mobile",
  "Data Science",
  "DevOps",
  "UI/UX",
  "Blockchain",
  "Product"
]

const sortOptions = [
  { value: "xp", label: "Most XP" },
  { value: "upvotes", label: "Most Upvotes" },
  { value: "recent", label: "Most Recent" },
  { value: "followers", label: "Most Followers" }
]

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchType, setSearchType] = useState("users")
  const [sortBy, setSortBy] = useState("xp")
  const [categoryFilter, setCategoryFilter] = useState("All Categories")
  const [results, setResults] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showRecentSearches, setShowRecentSearches] = useState(false)
  const [followStates, setFollowStates] = useState<Record<number, boolean>>({})
  const [searchScope, setSearchScope] = useState({ users: 1240, projects: 567 })

  // Initialize follow states
  useEffect(() => {
    const initialStates: Record<number, boolean> = {}
    mockUsers.forEach(user => {
      initialStates[user.id] = user.isFollowing
    })
    setFollowStates(initialStates)
  }, [])

  // Simulate search
  useEffect(() => {
    if (searchQuery.length > 0) {
      setIsLoading(true)
      setShowRecentSearches(false)
      
      // Simulate API call delay
      const timer = setTimeout(() => {
        if (searchType === "users") {
          const filteredUsers = mockUsers.filter(user => 
            user.name.toLowerCase().includes(searchQuery.toLowerCase())
          )
          setResults(filteredUsers)
        } else {
          const filteredProjects = mockProjects.filter(project => 
            project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            project.builder.toLowerCase().includes(searchQuery.toLowerCase())
          )
          setResults(filteredProjects)
        }
        setIsLoading(false)
      }, 500)
      
      return () => clearTimeout(timer)
    } else {
      setResults([])
      setShowRecentSearches(true)
    }
  }, [searchQuery, searchType])

  const handleFollow = (userId: number) => {
    setFollowStates(prev => ({
      ...prev,
      [userId]: !prev[userId]
    }))
    
    // In a real implementation, this would call an API
    alert(`Successfully ${followStates[userId] ? 'unfollowed' : 'followed'} user`)
  }

  const handleSearchFocus = () => {
    if (!searchQuery) {
      setShowRecentSearches(true)
    }
  }

  const handleSearchBlur = () => {
    // Delay hiding to allow clicking on recent searches
    setTimeout(() => setShowRecentSearches(false), 200)
  }

  const selectRecentSearch = (query: string) => {
    setSearchQuery(query)
    setShowRecentSearches(false)
  }

  return (
    <div className="min-h-screen bg-[#F7F5F3] p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-[#37322F] mb-2">Discover Builders & Projects</h1>
          <p className="text-[#605A57]">Find amazing builders and their projects in our community</p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-xl p-6 mb-8 border border-[#E0DEDB] shadow-sm relative">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Input 
                placeholder="Search for builders or projects..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={handleSearchFocus}
                onBlur={handleSearchBlur}
                className="h-12 border-[#E0DEDB] text-lg focus-visible:ring-[#37322F] animate-focus-pulse"
              />
              {showRecentSearches && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-[#E0DEDB] rounded-lg shadow-lg z-10 p-4">
                  <div className="mb-3">
                    <h3 className="text-sm font-medium text-[#37322F] mb-2">Recent Searches</h3>
                    <div className="flex flex-wrap gap-2">
                      {mockRecentSearches.map((search, index) => (
                        <Button 
                          key={index}
                          variant="outline" 
                          size="sm"
                          className="border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
                          onClick={() => selectRecentSearch(search)}
                        >
                          {search}
                        </Button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium text-[#37322F] mb-2">Trending Searches</h3>
                    <div className="flex flex-wrap gap-2">
                      {mockTrendingSearches.map((search, index) => (
                        <Button 
                          key={index}
                          variant="outline" 
                          size="sm"
                          className="border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
                          onClick={() => selectRecentSearch(search)}
                        >
                          {search}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="flex gap-2">
              <Button 
                variant={searchType === "users" ? "default" : "outline"}
                className={`${
                  searchType === "users" 
                    ? "bg-[#37322F] text-white hover:bg-[#37322F]/90" 
                    : "border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
                }`}
                onClick={() => setSearchType("users")}
              >
                Users
              </Button>
              <Button 
                variant={searchType === "projects" ? "default" : "outline"}
                className={`${
                  searchType === "projects" 
                    ? "bg-[#37322F] text-white hover:bg-[#37322F]/90" 
                    : "border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
                }`}
                onClick={() => setSearchType("projects")}
              >
                Projects
              </Button>
            </div>
          </div>
          
          {searchQuery && (
            <div className="mt-3 text-sm text-[#605A57]">
              Searching {searchScope.users.toLocaleString()} users and {searchScope.projects.toLocaleString()} projects
            </div>
          )}
        </div>

        {/* Filters */}
        {searchQuery && (
          <div className="bg-white rounded-xl p-6 mb-8 border border-[#E0DEDB] shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-[#37322F] mb-2 block">Sort By</label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="border-[#E0DEDB]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    {sortOptions.map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="text-sm font-medium text-[#37322F] mb-2 block">Category</label>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="border-[#E0DEDB]">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {isLoading ? (
          <div className="space-y-6">
            <div className="text-[#605A57]">
              Searching...
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl p-6 border border-[#E0DEDB] shadow-sm">
                  <div className="flex items-start gap-4">
                    <Skeleton className="h-16 w-16 rounded-full" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-5 w-32" />
                      <Skeleton className="h-4 w-24" />
                      <div className="flex gap-4 mt-4">
                        <div>
                          <Skeleton className="h-6 w-12" />
                          <Skeleton className="h-3 w-16 mt-1" />
                        </div>
                        <div>
                          <Skeleton className="h-6 w-12" />
                          <Skeleton className="h-3 w-16 mt-1" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : results.length > 0 ? (
          <div className="space-y-6">
            <div className="text-[#605A57]">
              Found {results.length} {searchType === "users" ? "builders" : "projects"}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {results.map((item, index) => (
                <div 
                  key={item.id} 
                  className="bg-white rounded-xl p-6 border border-[#E0DEDB] shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {searchType === "users" ? (
                    // User card
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 rounded-full bg-[#E0DEDB] flex-shrink-0"></div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-semibold text-[#37322F] text-lg">{item.name}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="secondary" className="bg-[#37322F]/10 text-[#37322F]">
                                Level {Math.floor(item.xp / 1000) + 1}
                              </Badge>
                              <Badge variant="secondary" className="bg-green-500/10 text-green-700">
                                {item.streak} day streak
                              </Badge>
                            </div>
                          </div>
                          <Button 
                            size="sm"
                            variant={followStates[item.id] ? "outline" : "default"}
                            className={
                              followStates[item.id] 
                                ? "border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5" 
                                : "bg-[#37322F] hover:bg-[#37322F]/90 text-white"
                            }
                            onClick={() => handleFollow(item.id)}
                          >
                            {followStates[item.id] ? "Following" : "Follow"}
                          </Button>
                        </div>
                        
                        <div className="flex gap-4 mt-4">
                          <div>
                            <div className="text-2xl font-bold text-[#37322F] animate-count-up">{item.xp.toLocaleString()}</div>
                            <div className="text-sm text-[#605A57]">XP</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-[#37322F] animate-count-up">{item.followers.toLocaleString()}</div>
                            <div className="text-sm text-[#605A57]">Followers</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    // Project card
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-semibold text-[#37322F] text-lg">{item.name}</h3>
                          <p className="text-[#605A57]">by {item.builder}</p>
                        </div>
                        <Badge variant="secondary" className="bg-[#37322F]/10 text-[#37322F]">
                          {item.category}
                        </Badge>
                      </div>
                      
                      <div className="flex gap-4 mb-4">
                        <div>
                          <div className="text-2xl font-bold text-[#37322F] animate-count-up">{item.upvotes.toLocaleString()}</div>
                          <div className="text-sm text-[#605A57]">Upvotes</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-[#37322F] animate-count-up">{item.waitlist}</div>
                          <div className="text-sm text-[#605A57]">Waitlist</div>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button variant="outline" className="border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5 flex-1">
                          View Project
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
                          onClick={() => alert(`Sharing project: ${item.name}`)}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="18" cy="5" r="3"></circle>
                            <circle cx="6" cy="12" r="3"></circle>
                            <circle cx="18" cy="19" r="3"></circle>
                            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                          </svg>
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : searchQuery ? (
          // No results state
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-[#E0DEDB] mx-auto mb-4 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#605A57" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-[#37322F] mb-2">No results found</h3>
            <p className="text-[#605A57] mb-6">Try adjusting your search or filters</p>
            
            <div className="max-w-md mx-auto">
              <h4 className="font-medium text-[#37322F] mb-3">Trending searches:</h4>
              <div className="flex flex-wrap justify-center gap-2">
                {mockTrendingSearches.map((suggestion) => (
                  <Button 
                    key={suggestion}
                    variant="outline" 
                    size="sm"
                    className="border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
                    onClick={() => setSearchQuery(suggestion)}
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          // Empty state with recent searches
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-[#E0DEDB] mx-auto mb-4 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#605A57" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-[#37322F] mb-2">Search for Builders or Projects</h3>
            <p className="text-[#605A57] mb-6">Enter a keyword above to discover amazing builders and their projects</p>
            
            <div className="max-w-md mx-auto">
              <h4 className="font-medium text-[#37322F] mb-3">Recent searches:</h4>
              <div className="flex flex-wrap justify-center gap-2">
                {mockRecentSearches.map((search) => (
                  <Button 
                    key={search}
                    variant="outline" 
                    size="sm"
                    className="border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
                    onClick={() => setSearchQuery(search)}
                  >
                    {search}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}