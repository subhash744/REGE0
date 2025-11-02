"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion"
import { 
  Tooltip, 
  TooltipContent, 
  TooltipProvider, 
  TooltipTrigger 
} from "@/components/ui/tooltip"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog"

// Mock data for gamification
const userStats = {
  currentXP: 1250,
  level: 5,
  streak: 15,
  nextLevelXP: 2000
}

const levelTiers = [
  { level: 1, xp: 0, title: "New Builder", description: "Just starting your journey" },
  { level: 2, xp: 500, title: "Getting Started", description: "Completed first project" },
  { level: 3, xp: 1000, title: "Building Momentum", description: "Consistent contributor" },
  { level: 4, xp: 2000, title: "Consistent Creator", description: "Regular updates and projects" },
  { level: 5, xp: 4000, title: "Community Contributor", description: "Active community member" },
  { level: 6, xp: 7000, title: "Innovation Leader", description: "Leading innovative projects" },
  { level: 7, xp: 12000, title: "Master Builder", description: "Recognized expert" },
]

const xpGainActions = [
  { action: "Create a project", xp: 100, description: "Start a new project to showcase" },
  { action: "Share an update", xp: 50, description: "Post progress on existing projects" },
  { action: "Get an upvote", xp: 10, description: "Receive community appreciation" },
  { action: "Daily login", xp: 20, description: "Consistent daily engagement" },
  { action: "Complete a challenge", xp: 150, description: "Finish daily community challenges" },
  { action: "Refer a builder", xp: 200, description: "Bring new members to the community" },
]

const mockBadges = [
  { id: 1, name: "First Project", description: "Create your first project", requirement: "Create 1 project", earned: true, date: "2023-03-15" },
  { id: 2, name: "Streak Master", description: "Maintain a 7-day streak", requirement: "Maintain 7-day streak", earned: true, date: "2023-04-22" },
  { id: 3, name: "Community Leader", description: "Reach Top 50 in leaderboard", requirement: "Reach Top 50", earned: true, date: "2023-05-10" },
  { id: 4, name: "100+ Views", description: "Get 100+ views on a project", requirement: "Get 100+ views", earned: true, date: "2023-05-18" },
  { id: 5, name: "Badge Collector", description: "Earn 5 different badges", requirement: "Earn 5 badges (You have 4)", earned: false },
  { id: 6, name: "Milestone Achiever", description: "Reach 1000 XP", requirement: "Reach 1000 XP (You have 1250)", earned: false },
  { id: 7, name: "Top Contributor", description: "Be in Top 10 for a month", requirement: "Be in Top 10 for a month", earned: false },
  { id: 8, name: "Legendary Builder", description: "Maintain 100-day streak", requirement: "Maintain 100-day streak (Current: 15 days)", earned: false },
]

const dailyChallenge = {
  task: "Share an update about your current project",
  reward: 50,
  completed: false,
  description: "Keep your community engaged with regular updates"
}

const referralStats = {
  code: "BUILDER2023",
  referredBuilders: 3,
  xpEarned: 600
}

const progressTimeline = [
  { id: 1, event: "Level Up", description: "Reached Level 2", date: "2023-03-20", xp: 500 },
  { id: 2, event: "First Badge", description: "Earned 'First Project'", date: "2023-03-25", xp: 100 },
  { id: 3, event: "Level Up", description: "Reached Level 3", date: "2023-04-10", xp: 1000 },
  { id: 4, event: "Streak Milestone", description: "7-day streak achieved", date: "2023-04-22", xp: 140 },
  { id: 5, event: "Level Up", description: "Reached Level 4", date: "2023-05-05", xp: 2000 },
  { id: 6, event: "Community Recognition", description: "Top 50 in leaderboard", date: "2023-05-15", xp: 250 },
  { id: 7, event: "Level Up", description: "Reached Level 5", date: "2023-06-01", xp: 4000 },
]

export default function GamificationPage() {
  const [showConfetti, setShowConfetti] = useState(false)
  const [dailyChallengeCompleted, setDailyChallengeCompleted] = useState(dailyChallenge.completed)
  const [copied, setCopied] = useState(false)
  const [showChallengeModal, setShowChallengeModal] = useState(false)
  const [activeTab, setActiveTab] = useState("mission") // mission, levels, badges, referral, timeline
  const [showOnboarding, setShowOnboarding] = useState(true)

  const xpProgress = (userStats.currentXP / userStats.nextLevelXP) * 100

  const handleLevelUp = () => {
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 3000)
  }

  const copyReferralCode = () => {
    navigator.clipboard.writeText(referralStats.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDailyChallenge = () => {
    if (dailyChallengeCompleted) {
      alert("You've already completed today's challenge!")
      return
    }
    
    setShowChallengeModal(true)
  }

  const completeChallenge = () => {
    setDailyChallengeCompleted(true)
    setShowChallengeModal(false)
    alert("Congratulations! You've completed today's challenge and earned 50 XP!")
  }

  const shareReferralCode = (platform: string) => {
    alert(`Sharing referral code via ${platform}...`)
  }

  return (
    <div className="min-h-screen bg-[#F7F5F3] p-4 md:p-8">
      {showOnboarding && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <Card className="max-w-md w-full">
            <CardHeader>
              <CardTitle className="text-[#37322F]">Welcome to Your Builder Journey</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[#605A57] mb-4">
                Earn XP through activities, climb levels, and unlock achievements. Start with today's challenge!
              </p>
              <div className="flex gap-2">
                <Button 
                  className="bg-[#37322F] hover:bg-[#37322F]/90 text-white"
                  onClick={() => setShowOnboarding(false)}
                >
                  Get Started
                </Button>
                <Button 
                  variant="outline" 
                  className="border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
                  onClick={() => setShowOnboarding(false)}
                >
                  Skip Tutorial
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Confetti effect for achievements */}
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

      {/* Daily Challenge Modal */}
      <Dialog open={showChallengeModal} onOpenChange={setShowChallengeModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-[#37322F]">Today's Challenge</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-[#605A57]">{dailyChallenge.task}</p>
            <p className="text-sm text-[#605A57]">{dailyChallenge.description}</p>
            <div className="bg-[#F7F5F3] rounded-lg p-4">
              <div className="flex justify-between items-center">
                <span className="font-medium text-[#37322F]">Reward</span>
                <span className="font-bold text-[#37322F]">+{dailyChallenge.reward} XP</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button 
                className="flex-1 bg-[#37322F] hover:bg-[#37322F]/90 text-white"
                onClick={completeChallenge}
              >
                Complete Challenge
              </Button>
              <Button 
                variant="outline" 
                className="flex-1 border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
                onClick={() => setShowChallengeModal(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-[#37322F] mb-4">Your Builder Journey</h1>
          <p className="text-[#605A57] max-w-2xl">
            Track your progress, earn rewards, and climb the ranks in our community
          </p>
        </div>

        {/* Current Mission Card */}
        <Card className="mb-8 border border-[#E0DEDB]">
          <CardHeader>
            <CardTitle className="text-[#37322F]">Your Current Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-[#37322F] text-lg">Daily Challenge</h3>
                <p className="text-[#605A57]">{dailyChallenge.task}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-medium text-[#37322F]">+{dailyChallenge.reward} XP</span>
                <Button 
                  className={`${
                    dailyChallengeCompleted 
                      ? 'bg-green-500 hover:bg-green-600' 
                      : 'bg-[#37322F] hover:bg-[#37322F]/90'
                  } text-white`}
                  onClick={handleDailyChallenge}
                >
                  {dailyChallengeCompleted ? 'Completed ✓' : 'Complete Challenge'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          <Button
            variant={activeTab === "mission" ? "default" : "outline"}
            className={`${
              activeTab === "mission" 
                ? "bg-[#37322F] text-white hover:bg-[#37322F]/90" 
                : "border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
            }`}
            onClick={() => setActiveTab("mission")}
          >
            Mission
          </Button>
          <Button
            variant={activeTab === "levels" ? "default" : "outline"}
            className={`${
              activeTab === "levels" 
                ? "bg-[#37322F] text-white hover:bg-[#37322F]/90" 
                : "border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
            }`}
            onClick={() => setActiveTab("levels")}
          >
            Levels
          </Button>
          <Button
            variant={activeTab === "badges" ? "default" : "outline"}
            className={`${
              activeTab === "badges" 
                ? "bg-[#37322F] text-white hover:bg-[#37322F]/90" 
                : "border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
            }`}
            onClick={() => setActiveTab("badges")}
          >
            Badges
          </Button>
          <Button
            variant={activeTab === "referral" ? "default" : "outline"}
            className={`${
              activeTab === "referral" 
                ? "bg-[#37322F] text-white hover:bg-[#37322F]/90" 
                : "border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
            }`}
            onClick={() => setActiveTab("referral")}
          >
            Referral
          </Button>
          <Button
            variant={activeTab === "timeline" ? "default" : "outline"}
            className={`${
              activeTab === "timeline" 
                ? "bg-[#37322F] text-white hover:bg-[#37322F]/90" 
                : "border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
            }`}
            onClick={() => setActiveTab("timeline")}
          >
            Timeline
          </Button>
        </div>

        {/* Tab Content */}
        {activeTab === "mission" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Header Stats */}
              <Card className="border border-[#E0DEDB]">
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-[#F7F5F3] rounded-lg">
                      <div className="text-3xl font-bold text-[#37322F]">{userStats.level}</div>
                      <div className="text-[#605A57]">Current Level</div>
                    </div>
                    <div className="text-center p-4 bg-[#F7F5F3] rounded-lg">
                      <div className="text-3xl font-bold text-[#37322F]">{userStats.currentXP.toLocaleString()}</div>
                      <div className="text-[#605A57]">Total XP</div>
                    </div>
                    <div className="text-center p-4 bg-[#F7F5F3] rounded-lg">
                      <div className="text-3xl font-bold text-[#37322F]">{userStats.streak}</div>
                      <div className="text-[#605A57]">Day Streak</div>
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <div className="flex justify-between mb-2">
                      <span className="text-[#37322F] font-medium">Progress to Level {userStats.level + 1}</span>
                      <span className="text-[#37322F] font-medium">{userStats.currentXP}/{userStats.nextLevelXP} XP</span>
                    </div>
                    <Progress 
                      value={xpProgress} 
                      className="h-3 bg-[#E0DEDB] animate-width" 
                    />
                    <button 
                      onClick={handleLevelUp}
                      className="mt-2 text-sm text-[#37322F] hover:underline"
                    >
                      How to earn more XP?
                    </button>
                  </div>
                </CardContent>
              </Card>

              {/* Recommended for You */}
              <Card className="border border-[#E0DEDB]">
                <CardHeader>
                  <CardTitle className="text-[#37322F]">Recommended for You</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-[#F7F5F3] rounded-lg border border-[#E0DEDB]">
                      <div className="flex justify-between">
                        <div>
                          <h3 className="font-semibold text-[#37322F]">Next Badge to Unlock</h3>
                          <p className="text-sm text-[#605A57]">Badge Collector - Earn 1 more badge</p>
                        </div>
                        <Badge variant="secondary" className="bg-[#37322F]/10 text-[#37322F]">
                          +100 XP
                        </Badge>
                      </div>
                      <Progress value={80} className="h-2 bg-[#E0DEDB] mt-2" />
                    </div>
                    
                    <div className="p-4 bg-[#F7F5F3] rounded-lg border border-[#E0DEDB]">
                      <div className="flex justify-between">
                        <div>
                          <h3 className="font-semibold text-[#37322F]">Next Milestone</h3>
                          <p className="text-sm text-[#605A57]">Reach 2000 XP - 750 XP remaining</p>
                        </div>
                        <Badge variant="secondary" className="bg-[#37322F]/10 text-[#37322F]">
                          +200 XP
                        </Badge>
                      </div>
                      <Progress value={62.5} className="h-2 bg-[#E0DEDB] mt-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              {/* How to Earn XP */}
              <Card className="border border-[#E0DEDB]">
                <CardHeader>
                  <CardTitle className="text-[#37322F]">How to Earn XP</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {xpGainActions.map((action, index) => (
                      <div key={index} className="flex justify-between items-center p-3 hover:bg-[#F7F5F3] rounded-lg">
                        <div>
                          <div className="font-medium text-[#37322F]">{action.action}</div>
                          <div className="text-sm text-[#605A57]">{action.description}</div>
                        </div>
                        <Badge variant="secondary" className="bg-[#37322F]/10 text-[#37322F]">
                          +{action.xp} XP
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === "levels" && (
          <Card className="border border-[#E0DEDB]">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-[#37322F] mb-6">Level System</h2>
              
              <div className="space-y-4">
                {levelTiers.map((tier, index) => (
                  <div 
                    key={tier.level} 
                    className={`flex items-center p-4 rounded-lg border ${
                      tier.level <= userStats.level 
                        ? 'bg-green-50 border-green-200' 
                        : 'bg-[#F7F5F3] border-[#E0DEDB]'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${
                      tier.level <= userStats.level 
                        ? 'bg-green-500' 
                        : 'bg-[#E0DEDB]'
                    }`}>
                      <span className={`font-bold ${tier.level <= userStats.level ? 'text-white' : 'text-[#605A57]'}`}>
                        {tier.level}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-semibold ${tier.level <= userStats.level ? 'text-[#37322F]' : 'text-[#605A57]'}`}>
                        {tier.title}
                      </h3>
                      <p className="text-sm text-[#605A57]">{tier.description}</p>
                      <p className="text-sm font-medium text-[#37322F]">{tier.xp.toLocaleString()}+ XP required</p>
                    </div>
                    {tier.level <= userStats.level && (
                      <Badge variant="secondary" className="bg-green-500 text-white">
                        Unlocked
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === "badges" && (
          <Card className="border border-[#E0DEDB]">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-[#37322F] mb-6">Your Badges</h2>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {mockBadges.map((badge, index) => (
                  <div 
                    key={badge.id} 
                    className={`p-4 rounded-lg text-center border transition-all duration-300 hover:scale-105 cursor-pointer ${
                      badge.earned 
                        ? 'bg-white border-[#37322F] shadow-sm' 
                        : 'bg-[#F7F5F3] border-[#E0DEDB]'
                    }`}
                    onClick={() => alert(`${badge.name}\n${badge.description}\n${badge.requirement}`)}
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
                    {badge.earned && (
                      <p className="text-xs text-green-600 mt-1">Earned {badge.date}</p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === "referral" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card className="border border-[#E0DEDB]">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold text-[#37322F] mb-6">Refer Builders</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <label className="text-sm font-medium text-[#37322F] mb-2 block">Your Referral Code</label>
                      <div className="flex gap-2">
                        <div className="flex-1 p-3 bg-[#F7F5F3] rounded-lg border border-[#E0DEDB]">
                          <code className="text-[#37322F]">{referralStats.code}</code>
                        </div>
                        <Button 
                          variant="outline" 
                          className="border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
                          onClick={copyReferralCode}
                        >
                          {copied ? 'Copied!' : 'Copy'}
                        </Button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-[#F7F5F3] rounded-lg">
                        <div className="text-2xl font-bold text-[#37322F]">{referralStats.referredBuilders}</div>
                        <div className="text-sm text-[#605A57]">Builders Referred</div>
                      </div>
                      <div className="text-center p-4 bg-[#F7F5F3] rounded-lg">
                        <div className="text-2xl font-bold text-[#37322F]">{referralStats.xpEarned}</div>
                        <div className="text-sm text-[#605A57]">XP Earned</div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-[#37322F] mb-3">Share Your Referral Link</h3>
                      <div className="flex flex-wrap gap-2">
                        <Button 
                          variant="outline" 
                          className="border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
                          onClick={() => shareReferralCode("Twitter")}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                            <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                          </svg>
                          Twitter
                        </Button>
                        <Button 
                          variant="outline" 
                          className="border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
                          onClick={() => shareReferralCode("Email")}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                            <polyline points="22,6 12,13 2,6"></polyline>
                          </svg>
                          Email
                        </Button>
                        <Button 
                          variant="outline" 
                          className="border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5"
                          onClick={() => shareReferralCode("WhatsApp")}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                            <path d="M21 12a9 9 0 1 1-9-9c0 1.93.78 3.68 2.04 4.95l-4.95 4.95a1 1 0 0 0 0 1.42l4.95 4.95a7 7 0 0 0 4.95 2.04z"></path>
                            <path d="M16 2v4M2 12h4"></path>
                          </svg>
                          WhatsApp
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div>
              <Card className="border border-[#E0DEDB]">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-[#37322F] mb-4">Referral Rewards</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <div className="w-5 h-5 rounded-full bg-[#37322F] flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </div>
                      <span className="text-[#605A57]">Earn 200 XP for each referred builder</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-5 h-5 rounded-full bg-[#37322F] flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </div>
                      <span className="text-[#605A57]">Referred builders get 100 XP bonus</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-5 h-5 rounded-full bg-[#37322F] flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </div>
                      <span className="text-[#605A57]">Special badge for top referrers</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === "timeline" && (
          <Card className="border border-[#E0DEDB]">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-[#37322F] mb-6">Your Journey</h2>
              
              <div className="space-y-6">
                {progressTimeline.map((event, index) => (
                  <div key={event.id} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 rounded-full bg-[#37322F] mt-2"></div>
                      {index < progressTimeline.length - 1 && (
                        <div className="w-0.5 h-full bg-[#37322F] flex-grow my-2"></div>
                      )}
                    </div>
                    <div className="pb-6">
                      <h3 className="font-semibold text-[#37322F]">{event.event}</h3>
                      <p className="text-sm text-[#605A57]">{event.description}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs font-medium text-[#37322F]">+{event.xp} XP</span>
                        <span className="text-xs text-[#605A57]">{event.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}