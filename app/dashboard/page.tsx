"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts"

// Mock data for the dashboard
const mockProjects = [
  { id: 1, name: "Brilliant Builder App", views: 1240, upvotes: 42, waitlist: 120, lastUpdated: "2023-06-15" },
  { id: 2, name: "Community Platform", views: 890, upvotes: 28, waitlist: 85, lastUpdated: "2023-06-10" },
  { id: 3, name: "Product Hunt Clone", views: 2100, upvotes: 76, waitlist: 210, lastUpdated: "2023-06-18" },
]

const mockEngagementData = [
  { date: "Jun 10", views: 45, upvotes: 12, followers: 3 },
  { date: "Jun 11", views: 52, upvotes: 18, followers: 5 },
  { date: "Jun 12", views: 67, upvotes: 22, followers: 7 },
  { date: "Jun 13", views: 89, upvotes: 31, followers: 12 },
  { date: "Jun 14", views: 78, upvotes: 28, followers: 9 },
  { date: "Jun 15", views: 102, upvotes: 35, followers: 15 },
  { date: "Jun 16", views: 120, upvotes: 42, followers: 18 },
]

const mockLeaderboard = [
  { rank: 1, name: "Alex Johnson", xp: 2450 },
  { rank: 2, name: "Sam Wilson", xp: 2320 },
  { rank: 3, name: "Taylor Reed", xp: 2180 },
]

const mockBadges = [
  { id: 1, name: "First Project", earned: true },
  { id: 2, name: "100+ Views", earned: true },
  { id: 3, name: "Streak Master", earned: false },
  { id: 4, name: "Community Leader", earned: false },
]

const mockActivities = [
  { id: 1, action: "Earned 'First Project' badge", time: "2 hours ago" },
  { id: 2, action: "Project 'Brilliant Builder App' reached 1000 views", time: "1 day ago" },
  { id: 3, action: "New follower: Jamie Smith", time: "2 days ago" },
]

export default function DashboardPage() {
  const [xpProgress, setXpProgress] = useState(0)
  const [streakDays, setStreakDays] = useState(7)
  const [profileCompletion, setProfileCompletion] = useState(75)
  const [showConfetti, setShowConfetti] = useState(false)
  const [dailyChallengeCompleted, setDailyChallengeCompleted] = useState(false)

  // Animate XP progress on load
  useEffect(() => {
    const timer = setTimeout(() => {
      setXpProgress(65) // Example progress
    }, 500)
    
    return () => clearTimeout(timer)
  }, [])

  // Trigger confetti when XP level ups
  const handleLevelUp = () => {
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 3000)
  }

  return (
    <div className="min-h-screen bg-[#F7F5F3] p-4 md:p-8">
      {/* Confetti effect for level up */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(100)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-2 h-2 rounded-full animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                backgroundColor: `hsl(${Math.random() * 360}, 100%, 50%)`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${Math.random() * 3 + 2}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* 1. Header Section */}
      <section className="mb-8 animate-fade-down">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#37322F]">Welcome back, Alex!</h1>
            <p className="text-[#605A57]">Ready to build something amazing today?</p>
          </div>
          <div className="flex gap-3">
            <Button className="bg-[#37322F] hover:bg-[#37322F]/90 text-white">
              Add Project
            </Button>
            <Button variant="outline" className="border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5">
              Share Update
            </Button>
          </div>
        </div>

        {/* XP level and streak summary */}
        <Card className="border border-[#E0DEDB]">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#37322F] font-medium">Level 5 Builder</span>
                  <span className="text-[#37322F] font-medium">650/1000 XP</span>
                </div>
                <Progress value={xpProgress} className="h-3 bg-[#E0DEDB]" />
                <button 
                  onClick={handleLevelUp}
                  className="mt-2 text-sm text-[#37322F] hover:underline"
                >
                  How to earn more XP?
                </button>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#37322F]">{streakDays}</div>
                  <div className="text-sm text-[#605A57]">Day Streak</div>
                </div>
                <div className="h-10 w-px bg-[#E0DEDB]"></div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#37322F]">#12</div>
                  <div className="text-sm text-[#605A57]">Rank</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 2. XP & Gamification Summary */}
        <section className="lg:col-span-2 space-y-6">
          <Card className="border border-[#E0DEDB]">
            <CardHeader>
              <CardTitle className="text-[#37322F]">Your Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Daily Challenge */}
                <div className="bg-[#F7F5F3] rounded-lg p-5">
                  <h3 className="font-semibold text-[#37322F] mb-2">Daily Challenge</h3>
                  <p className="text-sm text-[#605A57] mb-4">Share an update about your project</p>
                  <Button 
                    className={`w-full ${dailyChallengeCompleted ? 'bg-green-500 hover:bg-green-600' : 'bg-[#37322F] hover:bg-[#37322F]/90'}`}
                    onClick={() => setDailyChallengeCompleted(!dailyChallengeCompleted)}
                  >
                    {dailyChallengeCompleted ? 'Completed! +50 XP' : 'Complete Challenge'}
                  </Button>
                </div>

                {/* Badges */}
                <div>
                  <h3 className="font-semibold text-[#37322F] mb-3">Your Badges</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {mockBadges.map((badge) => (
                      <div 
                        key={badge.id}
                        className={`p-3 rounded-lg text-center border ${
                          badge.earned 
                            ? 'border-[#37322F] bg-white' 
                            : 'border-[#E0DEDB] bg-[#F7F5F3]'
                        } transition-transform duration-300 hover:scale-105`}
                      >
                        <div className={`w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center ${
                          badge.earned 
                            ? 'bg-[#37322F]' 
                            : 'bg-[#E0DEDB]'
                        }`}>
                          <span className={`font-bold ${badge.earned ? 'text-white' : 'text-[#605A57]'}`}>
                            {badge.id}
                          </span>
                        </div>
                        <span className={`text-xs ${badge.earned ? 'text-[#37322F]' : 'text-[#605A57]'}`}>
                          {badge.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 3. Project Overview */}
          <Card className="border border-[#E0DEDB]">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-[#37322F]">Your Projects</CardTitle>
              <Button variant="outline" className="border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5 text-sm">
                View All Projects
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockProjects.map((project, index) => (
                  <div 
                    key={project.id}
                    className="p-4 bg-white rounded-lg border border-[#E0DEDB] hover:shadow-md transition-all duration-300 hover:-translate-y-1 animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-[#37322F]">{project.name}</h3>
                        <p className="text-sm text-[#605A57]">Last updated: {project.lastUpdated}</p>
                      </div>
                      <div className="grid grid-cols-4 gap-4">
                        <div className="text-center">
                          <div className="font-semibold text-[#37322F]">{project.views}</div>
                          <div className="text-xs text-[#605A57]">Views</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold text-[#37322F]">{project.upvotes}</div>
                          <div className="text-xs text-[#605A57]">Upvotes</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold text-[#37322F]">{project.waitlist}</div>
                          <div className="text-xs text-[#605A57]">Waitlist</div>
                        </div>
                        <div>
                          <Button size="sm" variant="outline" className="border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5">
                            View
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <Button className="w-full bg-[#37322F] hover:bg-[#37322F]/90 text-white">
                  + Create New Project
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Right sidebar */}
        <section className="space-y-6">
          {/* 4. Engagement Analytics */}
          <Card className="border border-[#E0DEDB]">
            <CardHeader>
              <CardTitle className="text-[#37322F]">Engagement Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={mockEngagementData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E0DEDB" />
                    <XAxis dataKey="date" stroke="#605A57" />
                    <YAxis stroke="#605A57" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        borderColor: '#E0DEDB',
                        borderRadius: '0.5rem'
                      }} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="views" 
                      stroke="#8B5CF6" 
                      strokeWidth={2}
                      dot={{ stroke: '#8B5CF6', strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, stroke: '#8B5CF6' }}
                      name="Views"
                      animationDuration={1500}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="upvotes" 
                      stroke="#10B981" 
                      strokeWidth={2}
                      dot={{ stroke: '#10B981', strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, stroke: '#10B981' }}
                      name="Upvotes"
                      animationDuration={1500}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              
              <div className="grid grid-cols-3 gap-4 mt-4">
                <div className="text-center p-3 bg-white rounded-lg border border-[#E0DEDB]">
                  <div className="text-xl font-bold text-[#37322F] animate-count-up">542</div>
                  <div className="text-sm text-[#605A57]">Profile Views</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-[#E0DEDB]">
                  <div className="text-xl font-bold text-[#37322F] animate-count-up">124</div>
                  <div className="text-sm text-[#605A57]">Upvotes</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg border border-[#E0DEDB]">
                  <div className="text-xl font-bold text-[#37322F] animate-count-up">28</div>
                  <div className="text-sm text-[#605A57]">Followers</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 5. Community Snapshot */}
          <Card className="border border-[#E0DEDB]">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-[#37322F]">This Week's Leaders</CardTitle>
              <Button variant="link" className="text-[#37322F] p-0 h-auto">
                See Full Leaderboard
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockLeaderboard.map((user, index) => (
                  <div 
                    key={user.rank}
                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-[#F7F5F3] transition-colors duration-200 animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      user.rank === 1 
                        ? 'bg-yellow-400' 
                        : user.rank === 2 
                          ? 'bg-gray-300' 
                          : 'bg-amber-700'
                    }`}>
                      <span className="font-bold text-white">{user.rank}</span>
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-[#37322F]">{user.name}</div>
                      <div className="text-sm text-[#605A57]">{user.xp} XP</div>
                    </div>
                    <Badge 
                      variant="secondary" 
                      className="bg-[#37322F]/10 text-[#37322F]"
                    >
                      #{user.rank}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 6. Recent Activity Feed */}
          <Card className="border border-[#E0DEDB]">
            <CardHeader>
              <CardTitle className="text-[#37322F]">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockActivities.map((activity, index) => (
                  <div 
                    key={activity.id}
                    className="flex gap-3 animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="w-2 h-2 rounded-full bg-[#37322F] mt-2 flex-shrink-0 animate-pulse"></div>
                    <div>
                      <p className="text-[#37322F]">{activity.action}</p>
                      <p className="text-xs text-[#605A57]">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 7. Profile Completion & Referrals */}
          <Card className="border border-[#E0DEDB]">
            <CardHeader>
              <CardTitle className="text-[#37322F]">Complete Your Profile</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-[#37322F]">Profile Completion</span>
                    <span className="text-sm text-[#37322F]">{profileCompletion}%</span>
                  </div>
                  <Progress value={profileCompletion} className="h-2 bg-[#E0DEDB]" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    <span className="text-sm text-[#37322F]">Add a bio</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </div>
                    <span className="text-sm text-[#37322F]">Connect social accounts</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-[#E0DEDB] flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#605A57" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                      </svg>
                    </div>
                    <span className="text-sm text-[#37322F]">Add 3 more projects</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-[#E0DEDB] flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#605A57" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                      </svg>
                    </div>
                    <span className="text-sm text-[#37322F]">Maintain 30-day streak</span>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-[#E0DEDB]">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-[#37322F]">Your Referral Code</span>
                    <Button variant="outline" size="sm" className="border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5">
                      Copy
                    </Button>
                  </div>
                  <div className="p-3 bg-[#F7F5F3] rounded-lg">
                    <code className="text-sm text-[#37322F]">BUILDER2023</code>
                  </div>
                  <Button variant="link" className="text-[#37322F] p-0 h-auto mt-2">
                    Invite Builders
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>

      {/* 8. Footer or Quick Links */}
      <footer className="mt-8 pt-6 border-t border-[#E0DEDB]">
        <div className="flex flex-wrap gap-4 justify-center">
          <Button variant="link" className="text-[#37322F] p-0 h-auto">
            Profile
          </Button>
          <Button variant="link" className="text-[#37322F] p-0 h-auto">
            Projects
          </Button>
          <Button variant="link" className="text-[#37322F] p-0 h-auto">
            Leaderboard
          </Button>
          <Button variant="link" className="text-[#37322F] p-0 h-auto">
            Map
          </Button>
        </div>
      </footer>
    </div>
  )
}