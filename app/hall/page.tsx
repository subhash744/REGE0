"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Tooltip, 
  TooltipContent, 
  TooltipProvider, 
  TooltipTrigger 
} from "@/components/ui/tooltip"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

// Mock data for Hall of Fame
const mockTopBuilders = [
  { id: 1, name: "Taylor Reed", avatar: "", totalXP: 45200, badges: 24, streak: 220 },
  { id: 2, name: "Alex Johnson", avatar: "", totalXP: 42500, badges: 22, streak: 185 },
  { id: 3, name: "Sam Wilson", avatar: "", totalXP: 39800, badges: 20, streak: 162 },
  { id: 4, name: "Casey Smith", avatar: "", totalXP: 37200, badges: 18, streak: 148 },
  { id: 5, name: "Jordan Lee", avatar: "", totalXP: 32800, badges: 16, streak: 125 },
  { id: 6, name: "Peyton Miller", avatar: "", totalXP: 29800, badges: 15, streak: 114 },
  { id: 7, name: "Morgan Chen", avatar: "", totalXP: 26900, badges: 14, streak: 95 },
  { id: 8, name: "Riley Brown", avatar: "", totalXP: 24200, badges: 12, streak: 80 },
]

const mockBadges = [
  { id: 1, name: "First Project", description: "Create your first project", requirement: "Create 1 project", earned: true },
  { id: 2, name: "Streak Master", description: "Maintain a 30-day streak", requirement: "Maintain 30-day streak", earned: true },
  { id: 3, name: "Community Leader", description: "Reach Top 10 in leaderboard", requirement: "Reach Top 10", earned: true },
  { id: 4, name: "1000+ Views", description: "Get 1000+ views on a project", requirement: "Get 1000+ views", earned: true },
  { id: 5, name: "Badge Collector", description: "Earn 10 different badges", requirement: "Earn 10 badges (You have 4)", earned: false },
  { id: 6, name: "Milestone Achiever", description: "Reach 10000 XP", requirement: "Reach 10000 XP (You have 1250)", earned: false },
  { id: 7, name: "Top Contributor", description: "Be in Top 5 for 3 months", requirement: "Be in Top 5 for 3 months", earned: false },
  { id: 8, name: "Legendary Builder", description: "Maintain 365-day streak", requirement: "Maintain 365-day streak (Current: 15 days)", earned: false },
]

const mockMilestones = [
  { id: 1, name: "100 Days Streak", achieved: true, date: "2023-05-15" },
  { id: 2, name: "1000 XP", achieved: true, date: "2023-03-22" },
  { id: 3, name: "50 Projects", achieved: true, date: "2023-06-10" },
  { id: 4, name: "10000 XP", achieved: false, date: null, requirement: "Reach 10000 XP (You have 1250)" },
  { id: 5, name: "365 Days Streak", achieved: false, date: null, requirement: "Maintain 365-day streak (Current: 15 days)" },
  { id: 6, name: "100 Followers", achieved: true, date: "2023-04-18" },
]

const userStats = {
  currentXP: 1250,
  level: 5,
  streak: 15,
  nextLevelXP: 2000,
  badges: 4
}

export default function HallOfFamePage() {
  const [timeFrame, setTimeFrame] = useState("allTime")
  const [showAchievableMilestones, setShowAchievableMilestones] = useState(false)

  const xpToNextMilestone = 10000 - userStats.currentXP
  const badgesToCollect = 10 - userStats.badges

  return (
    <div className="min-h-screen bg-[#F7F5F3] p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-[#37322F] mb-4">Hall of Fame</h1>
          <p className="text-[#605A57] max-w-2xl mx-auto">
            Celebrating our most outstanding community members and their incredible achievements
          </p>
        </div>

        {/* Your Progress Section */}
        <Card className="mb-12 border border-[#E0DEDB]">
          <CardHeader>
            <CardTitle className="text-[#37322F]">Your Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#F7F5F3] rounded-lg p-5">
                <h3 className="font-semibold text-[#37322F] mb-2">Level Progress</h3>
                <div className="text-3xl font-bold text-[#37322F] mb-2">{userStats.currentXP}/{userStats.nextLevelXP} XP</div>
                <p className="text-sm text-[#605A57]">
                  {userStats.nextLevelXP - userStats.currentXP} XP to next level
                </p>
              </div>
              
              <div className="bg-[#F7F5F3] rounded-lg p-5">
                <h3 className="font-semibold text-[#37322F] mb-2">Hall of Fame Path</h3>
                <div className="text-3xl font-bold text-[#37322F] mb-2">{xpToNextMilestone} XP</div>
                <p className="text-sm text-[#605A57]">
                  To qualify for Hall of Fame
                </p>
              </div>
              
              <div className="bg-[#F7F5F3] rounded-lg p-5">
                <h3 className="font-semibold text-[#37322F] mb-2">Badge Collection</h3>
                <div className="text-3xl font-bold text-[#37322F] mb-2">{badgesToCollect} Badges</div>
                <p className="text-sm text-[#605A57]">
                  To unlock Hall of Fame eligibility
                </p>
              </div>
            </div>
            
            <div className="mt-6">
              <Button className="bg-[#37322F] hover:bg-[#37322F]/90 text-white">
                View My Progress Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Top Builders Grid */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
            <h2 className="text-2xl font-bold text-[#37322F] mb-4 md:mb-0">Top Builders</h2>
            <div className="flex gap-2">
              <Button 
                variant={timeFrame === "month" ? "default" : "outline"}
                className={`${
                  timeFrame === "month" 
                    ? "bg-[#37322F] text-white hover:bg-[#37322F]/90" 
                    : "border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
                }`}
                onClick={() => setTimeFrame("month")}
              >
                This Month (Oct 1 - Oct 31)
              </Button>
              <Button 
                variant={timeFrame === "allTime" ? "default" : "outline"}
                className={`${
                  timeFrame === "allTime" 
                    ? "bg-[#37322F] text-white hover:bg-[#37322F]/90" 
                    : "border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
                }`}
                onClick={() => setTimeFrame("allTime")}
              >
                All-Time
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockTopBuilders.map((builder, index) => (
              <div 
                key={builder.id} 
                className="bg-white rounded-xl p-6 border border-[#E0DEDB] shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 animate-fade-in cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => alert(`Viewing journey of ${builder.name}`)}
              >
                <div className="text-center">
                  <div className="relative inline-block mb-4">
                    <div className="w-20 h-20 rounded-full bg-[#E0DEDB] mx-auto"></div>
                    {index < 3 && (
                      <div className={`absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center ${
                        index === 0 
                          ? 'bg-yellow-400' 
                          : index === 1 
                            ? 'bg-gray-300' 
                            : 'bg-amber-700'
                      }`}>
                        <span className="font-bold text-white">{index + 1}</span>
                      </div>
                    )}
                  </div>
                  
                  <h3 className="font-semibold text-[#37322F] text-lg mb-1">{builder.name}</h3>
                  <div className="text-sm text-[#605A57] mb-4">Level {Math.floor(builder.totalXP / 10000) + 1}</div>
                  
                  <div className="space-y-3">
                    <div>
                      <div className="text-2xl font-bold text-[#37322F] animate-count-up">{builder.totalXP.toLocaleString()}</div>
                      <div className="text-sm text-[#605A57]">Total XP</div>
                    </div>
                    
                    <div className="flex justify-between">
                      <div>
                        <div className="font-medium text-[#37322F]">{builder.badges}</div>
                        <div className="text-xs text-[#605A57]">Badges</div>
                      </div>
                      <div>
                        <div className="font-medium text-[#37322F]">{builder.streak}</div>
                        <div className="text-xs text-[#605A57]">Day Streak</div>
                      </div>
                    </div>
                  </div>
                  
                  <Button variant="outline" size="sm" className="mt-4 border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5 w-full">
                    View Journey
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Badge Gallery */}
        <div className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-[#37322F]">Achievement Badges</h2>
            <Button 
              variant="outline" 
              className="border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
              onClick={() => alert("Challenging a friend...")}
            >
              Challenge a Friend
            </Button>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-6">
            {mockBadges.map((badge, index) => (
              <div 
                key={badge.id} 
                className={`p-4 rounded-xl text-center border transition-all duration-300 hover:scale-105 cursor-pointer ${
                  badge.earned 
                    ? 'bg-white border-[#37322F] shadow-sm' 
                    : 'bg-[#F7F5F3] border-[#E0DEDB]'
                } animate-fade-in`}
                style={{ animationDelay: `${index * 0.05}s` }}
                onClick={() => alert(`Badge: ${badge.name}\n${badge.description}`)}
              >
                <div className={`w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center ${
                  badge.earned 
                    ? 'bg-gradient-to-br from-purple-500 to-indigo-600' 
                    : 'bg-[#E0DEDB]'
                }`}>
                  <span className={`text-xl font-bold ${badge.earned ? 'text-white' : 'text-[#605A57]'}`}>
                    {badge.id}
                  </span>
                </div>
                <h3 className={`font-medium text-sm mb-1 ${badge.earned ? 'text-[#37322F]' : 'text-[#605A57]'}`}>
                  {badge.name}
                </h3>
                <p className={`text-xs mb-2 ${badge.earned ? 'text-[#605A57]' : 'text-[#605A57]/70'}`}>
                  {badge.description}
                </p>
                {!badge.earned && (
                  <p className={`text-xs ${badge.earned ? 'text-[#605A57]' : 'text-[#605A57]/70'}`}>
                    {badge.requirement}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Milestone Display */}
        <div>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-[#37322F]">Community Milestones</h2>
            <Button 
              variant="outline" 
              className="border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
              onClick={() => setShowAchievableMilestones(!showAchievableMilestones)}
            >
              {showAchievableMilestones ? "Show All Milestones" : "Show Achievable for Me"}
            </Button>
          </div>
          
          <div className="bg-white rounded-xl p-6 border border-[#E0DEDB] shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(showAchievableMilestones 
                ? mockMilestones.filter(m => !m.achieved) 
                : mockMilestones
              ).map((milestone, index) => (
                <div 
                  key={milestone.id} 
                  className={`p-5 rounded-lg border cursor-pointer transition-all duration-300 hover:shadow-md ${
                    milestone.achieved 
                      ? 'border-green-500 bg-green-50' 
                      : 'border-[#E0DEDB] bg-[#F7F5F3]'
                  } animate-fade-in`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => alert(`Milestone: ${milestone.name}\n${milestone.achieved ? `Achieved on ${milestone.date}` : milestone.requirement}`)}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      milestone.achieved 
                        ? 'bg-green-500' 
                        : 'bg-[#E0DEDB]'
                    }`}>
                      {milestone.achieved ? (
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-[#605A57]"></div>
                      )}
                    </div>
                    <div>
                      <h3 className={`font-medium ${milestone.achieved ? 'text-[#37322F]' : 'text-[#605A57]'}`}>
                        {milestone.name}
                      </h3>
                      {milestone.achieved && milestone.date && (
                        <p className="text-sm text-[#605A57] mt-1">Achieved on {milestone.date}</p>
                      )}
                      {!milestone.achieved && milestone.requirement && (
                        <p className="text-sm text-[#605A57] mt-1">{milestone.requirement}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}