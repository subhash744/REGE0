"use client"

import type React from "react"
import Link from "next/link"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"

// Confetti effect component
function ConfettiEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    // Set canvas size
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    
    // Confetti particles
    const particles: any[] = []
    const particleCount = 150 // Kept low for performance
    // More colorful palette
    const colors = [
      '#FF5252', // Red
      '#FF4081', // Pink
      '#E040FB', // Purple
      '#7C4DFF', // Deep Purple
      '#536DFE', // Indigo
      '#448AFF', // Blue
      '#40C4FF', // Light Blue
      '#18FFFF', // Cyan
      '#64FFDA', // Teal
      '#69F0AE', // Green
      '#B2FF59', // Light Green
      '#EEFF41', // Lime
      '#FFFF00', // Yellow
      '#FFD740', // Amber
      '#FFAB40', // Orange
      '#FF6E40'  // Deep Orange
    ]
    
    // Create initial particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        size: Math.random() * 10 + 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        speed: Math.random() * 3 + 2,
        angle: Math.random() * 360,
        angularVelocity: Math.random() * 0.2 - 0.1,
        shape: Math.random() > 0.5 ? 'rectangle' : 'circle' // Mix of shapes
      })
    }
    
    let animationFrameId: number
    
    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      particles.forEach((p, i) => {
        // Update position
        p.y += p.speed
        p.angle += p.angularVelocity
        
        // Reset particles that go off screen
        if (p.y > canvas.height) {
          p.y = -20
          p.x = Math.random() * canvas.width
        }
        
        // Draw particle based on shape
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.angle)
        ctx.fillStyle = p.color
        
        if (p.shape === 'circle') {
          ctx.beginPath()
          ctx.arc(0, 0, p.size/2, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size)
        }
        ctx.restore()
      })
      
      animationFrameId = requestAnimationFrame(animate)
    }
    
    // Start animation
    animate()
    
    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId)
    }
  }, [])
  
  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-50"
    />
  )
}

export default function LandingPage() {
  const [xpProgress, setXpProgress] = useState(0)
  const [buildersCount, setBuildersCount] = useState(0)
  const [projectsCount, setProjectsCount] = useState(0)
  const [waitlistCount, setWaitlistCount] = useState(0)
  const [showConfetti, setShowConfetti] = useState(true)
  const heroRef = useRef<HTMLDivElement>(null)

  // Animate counters on scroll
  useEffect(() => {
    const animateCounters = () => {
      setBuildersCount(1200)
      setProjectsCount(350)
      setWaitlistCount(2800)
    }

    // Simple scroll trigger
    animateCounters()
    
    // Keep confetti visible for longer but not indefinitely
    const timer = setTimeout(() => {
      setShowConfetti(false)
    }, 8000) // Extended to 8 seconds for more continuous effect
    
    return () => clearTimeout(timer)
  }, [])

  // Animate XP bar
  useEffect(() => {
    const timer = setTimeout(() => {
      setXpProgress(75)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="w-full min-h-screen relative bg-[#F7F5F3] overflow-x-hidden flex flex-col justify-start items-center">
      {/* Confetti Effect */}
      {showConfetti && <ConfettiEffect />}
      
      <div className="relative flex flex-col justify-start items-center w-full">
        {/* Main container with proper margins */}
        <div className="w-full max-w-none px-4 sm:px-6 md:px-8 lg:px-0 lg:max-w-[1060px] lg:w-[1060px] relative flex flex-col justify-start items-start min-h-screen">
          
          {/* 1. Hero Section */}
          <section ref={heroRef} className="pt-16 sm:pt-20 md:pt-24 lg:pt-[180px] pb-16 sm:pb-20 md:pb-24 flex flex-col justify-start items-center px-2 sm:px-4 md:px-8 lg:px-0 w-full">
            <div className="w-full max-w-[937px] lg:w-[937px] flex flex-col justify-center items-center gap-6 sm:gap-8">
              <div className="self-stretch rounded-[3px] flex flex-col justify-center items-center gap-4 sm:gap-6">
                <div className="w-full max-w-[748.71px] lg:w-[748.71px] text-center flex justify-center flex-col text-[#37322F] text-[36px] sm:text-[52px] md:text-[64px] lg:text-[80px] font-normal leading-[1.1] sm:leading-[1.15] md:leading-[1.2] lg:leading-24 font-serif px-2 sm:px-4 md:px-0 animate-fade-up animate-delay-100">
                  <div className="animate-fade-up animate-delay-0">Build in Public.</div>
                  <div className="animate-fade-up animate-delay-200 mt-2">Get Discovered.</div>
                  <div className="animate-fade-up animate-delay-400 mt-2">Level Up.</div>
                </div>
                <div className="w-full max-w-[506.08px] lg:w-[506.08px] text-center flex justify-center flex-col text-[rgba(55,50,47,0.80)] sm:text-lg md:text-xl leading-[1.4] sm:leading-[1.45] md:leading-[1.5] lg:leading-7 font-sans px-2 sm:px-4 md:px-0 lg:text-lg font-medium text-sm animate-fade-in animate-delay-500">
                  A community for builders to showcase their work, track progress, and grow together.
                </div>
              </div>
            </div>

            <div className="w-full max-w-[497px] lg:w-[497px] flex flex-col justify-center items-center gap-6 sm:gap-8 md:gap-10 lg:gap-12 relative z-10 mt-8 sm:mt-10 md:mt-12 lg:mt-16">
              <div className="flex justify-center items-center gap-4">
                <Button className="h-12 px-8 bg-[#37322F] hover:bg-[#37322F]/90 text-white rounded-full font-medium text-base shadow-[0px_0px_0px_2.5px_rgba(255,255,255,0.08)_inset] transition-all duration-300 hover:scale-105 hover:shadow-lg animate-pulse animate-duration-2000">
                  Join Waitlist
                </Button>
                <Button variant="outline" className="h-12 px-8 border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5 rounded-full font-medium text-base transition-all duration-300 hover:scale-105 hover:shadow-md">
                  Sign In
                </Button>
              </div>
            </div>

            <div className="absolute top-[180px] sm:top-[200px] md:top-[220px] lg:top-[260px] left-1/2 transform -translate-x-1/2 z-0 pointer-events-none">
              <div className="w-[936px] sm:w-[1404px] md:w-[2106px] lg:w-[2808px] h-auto opacity-30 sm:opacity-40 md:opacity-50 mix-blend-multiply bg-gradient-to-r from-transparent via-[#37322F]/20 to-transparent h-32 rounded-full blur-3xl animate-gradient-shift"></div>
            </div>
          </section>

          {/* 2. Core Concept Section */}
          <section className="w-full py-16 sm:py-20 md:py-24 border-t border-[rgba(55,50,47,0.12)]">
            <div className="max-w-6xl mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="text-2xl md:text-3xl font-semibold text-[#37322F] mb-4">How It Works</h2>
                <p className="text-[#605A57] max-w-2xl mx-auto">
                  Our platform empowers builders to showcase their work and grow with the community
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white rounded-xl shadow-sm p-8 border border-[#E0DEDB] hover:shadow-md transition-all duration-300 hover:-translate-y-2 animate-fade-up">
                  <div className="w-12 h-12 rounded-full bg-[#37322F]/10 flex items-center justify-center mb-6 animate-bounce animate-duration-3000">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#37322F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-[#37322F] mb-3">Share what you build</h3>
                  <p className="text-[#605A57]">
                    Showcase your projects, progress updates, and milestones to the community.
                  </p>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm p-8 border border-[#E0DEDB] hover:shadow-md transition-all duration-300 hover:-translate-y-2 animate-fade-up animate-delay-200">
                  <div className="w-12 h-12 rounded-full bg-[#37322F]/10 flex items-center justify-center mb-6 animate-bounce animate-duration-3000 animate-delay-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#37322F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-[#37322F] mb-3">Track your progress</h3>
                  <p className="text-[#605A57]">
                    Visualize your growth with analytics, streaks, and achievement tracking.
                  </p>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm p-8 border border-[#E0DEDB] hover:shadow-md transition-all duration-300 hover:-translate-y-2 animate-fade-up animate-delay-400">
                  <div className="w-12 h-12 rounded-full bg-[#37322F]/10 flex items-center justify-center mb-6 animate-bounce animate-duration-3000 animate-delay-600">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#37322F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-[#37322F] mb-3">Grow with the community</h3>
                  <p className="text-[#605A57]">
                    Connect with other builders, get feedback, and collaborate on projects.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Gamification Section */}
          <section className="w-full py-16 sm:py-20 md:py-24 bg-white border-y border-[rgba(55,50,47,0.12)]">
            <div className="max-w-6xl mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="text-2xl md:text-3xl font-semibold text-[#37322F] mb-4">Level Up Your Journey</h2>
                <p className="text-[#605A57] max-w-2xl mx-auto">
                  Earn XP by sharing progress and engaging with the community
                </p>
              </div>
              
              <div className="max-w-3xl mx-auto">
                <div className="mb-10">
                  <div className="flex justify-between mb-2">
                    <span className="text-[#37322F] font-medium">XP Progress</span>
                    <span className="text-[#37322F] font-medium">750/1000</span>
                  </div>
                  <div className="h-4 bg-[#E0DEDB] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-[#37322F] rounded-full transition-all duration-1500 ease-out animate-width"
                      style={{ width: `${xpProgress}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="bg-[#F7F5F3] rounded-lg p-5 text-center hover:scale-105 transition-all duration-300 hover:shadow-lg">
                    <div className="w-12 h-12 rounded-full bg-[#37322F]/10 flex items-center justify-center mx-auto mb-3 hover:scale-110 transition-transform duration-300">
                      <span className="text-[#37322F] font-bold">XP</span>
                    </div>
                    <h3 className="font-semibold text-[#37322F] mb-1">Experience Points</h3>
                    <p className="text-sm text-[#605A57]">Earn for activities</p>
                  </div>
                  
                  <div className="bg-[#F7F5F3] rounded-lg p-5 text-center hover:scale-105 transition-all duration-300 hover:shadow-lg">
                    <div className="w-12 h-12 rounded-full bg-[#37322F]/10 flex items-center justify-center mx-auto mb-3 hover:scale-110 transition-transform duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#37322F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="8" r="7"></circle>
                        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
                      </svg>
                    </div>
                    <h3 className="font-semibold text-[#37322F] mb-1">Badges</h3>
                    <p className="text-sm text-[#605A57]">Unlock achievements</p>
                  </div>
                  
                  <div className="bg-[#F7F5F3] rounded-lg p-5 text-center hover:scale-105 transition-all duration-300 hover:shadow-lg">
                    <div className="w-12 h-12 rounded-full bg-[#37322F]/10 flex items-center justify-center mx-auto mb-3 hover:scale-110 transition-transform duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#37322F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                      </svg>
                    </div>
                    <h3 className="font-semibold text-[#37322F] mb-1">Streaks</h3>
                    <p className="text-sm text-[#605A57]">Maintain consistency</p>
                  </div>
                  
                  <div className="bg-[#F7F5F3] rounded-lg p-5 text-center hover:scale-105 transition-all duration-300 hover:shadow-lg">
                    <div className="w-12 h-12 rounded-full bg-[#37322F]/10 flex items-center justify-center mx-auto mb-3 hover:scale-110 transition-transform duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#37322F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"></path>
                        <path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"></path>
                        <path d="M12 2v2"></path>
                        <path d="M12 22v-2"></path>
                        <path d="m17 20.66-1-1.73"></path>
                        <path d="M11 10.27 7 3.34"></path>
                        <path d="m20.66 17-1.73-1"></path>
                        <path d="m3.34 7 1.73 1"></path>
                        <path d="M14 12h8"></path>
                        <path d="M2 12h2"></path>
                        <path d="m20.66 7-1.73 1"></path>
                        <path d="m3.34 17 1.73-1"></path>
                        <path d="m17 3.34-1 1.73"></path>
                        <path d="m11 13.73-4 6.93"></path>
                      </svg>
                    </div>
                    <h3 className="font-semibold text-[#37322F] mb-1">Challenges</h3>
                    <p className="text-sm text-[#605A57]">Daily goals to complete</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Community Activity Section */}
          <section className="w-full py-16 sm:py-20 md:py-24">
            <div className="max-w-6xl mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="text-2xl md:text-3xl font-semibold text-[#37322F] mb-4">Join Our Growing Community</h2>
                <p className="text-[#605A57] max-w-2xl mx-auto">
                  Builders from around the world are sharing their journeys and growing together
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                <div className="bg-white rounded-xl shadow-sm p-8 text-center border border-[#E0DEDB] hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="text-4xl font-bold text-[#37322F] mb-2 animate-count-up" data-target="1200">{buildersCount.toLocaleString()}+</div>
                  <div className="text-[#605A57]">Builders Joined</div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm p-8 text-center border border-[#E0DEDB] hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="text-4xl font-bold text-[#37322F] mb-2 animate-count-up" data-target="350">{projectsCount.toLocaleString()}+</div>
                  <div className="text-[#605A57]">Projects Launched</div>
                </div>
                
                <div className="bg-white rounded-xl shadow-sm p-8 text-center border border-[#E0DEDB] hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="text-4xl font-bold text-[#37322F] mb-2 animate-count-up" data-target="2800">{waitlistCount.toLocaleString()}+</div>
                  <div className="text-[#605A57]">Waitlist Signups</div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-8 border border-[#E0DEDB]">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-semibold text-[#37322F]">Top Builders This Week</h3>
                  <Link href="/leaderboard" className="text-[#37322F] hover:underline text-sm flex items-center group">
                    See full leaderboard
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1 group-hover:translate-x-1 transition-transform duration-300">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </Link>
                </div>
                
                <div className="space-y-4">
                  {[1, 2, 3].map((rank) => (
                    <div key={rank} className="flex items-center p-4 hover:bg-[#F7F5F3] rounded-lg transition-all duration-200 hover:scale-[1.02]">
                      <div className="w-8 h-8 rounded-full bg-[#37322F]/10 flex items-center justify-center mr-4">
                        <span className="font-semibold text-[#37322F]">#{rank}</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-[#E0DEDB] mr-3 border-2 border-[#37322F]/20 animate-pulse"></div>
                        <div>
                          <div className="font-medium text-[#37322F]">Builder Name {rank}</div>
                          <div className="text-sm text-[#605A57]">{1000 - rank * 100} XP</div>
                        </div>
                      </div>
                      <div className="ml-auto text-[#37322F] font-medium">+{50 - rank * 10} XP today</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 5. Waitlist Products Section */}
          <section className="w-full py-16 sm:py-20 md:py-24 bg-white border-y border-[rgba(55,50,47,0.12)]">
            <div className="max-w-6xl mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="text-2xl md:text-3xl font-semibold text-[#37322F] mb-4">Join Upcoming Products Before They Launch</h2>
                <p className="text-[#605A57] max-w-2xl mx-auto">
                  Get early access to innovative products from our community builders
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {[1, 2, 3, 4].map((item) => (
                  <div key={item} className="bg-[#F7F5F3] rounded-xl overflow-hidden border border-[#E0DEDB] hover:shadow-lg transition-all duration-300 hover:-translate-y-2 group">
                    <div className="h-40 bg-[#E0DEDB]/50 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                      <div className="bg-[#37322F]/10 w-16 h-16 rounded-lg flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#37322F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                          <line x1="8" y1="21" x2="16" y2="21"></line>
                          <line x1="12" y1="17" x2="12" y2="21"></line>
                        </svg>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-semibold text-[#37322F] mb-1">Product {item}</h3>
                      <p className="text-sm text-[#605A57] mb-3">Innovative solution for...</p>
                      <div className="flex justify-between items-center">
                        <span className="text-xs bg-[#37322F]/10 text-[#37322F] px-2 py-1 rounded">Coming Soon</span>
                        <span className="text-xs text-[#605A57]">{Math.floor(Math.random() * 500) + 100} waitlist</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="text-center">
                <Button className="h-12 px-8 bg-[#37322F] hover:bg-[#37322F]/90 text-white rounded-full font-medium text-base hover:scale-105 hover:shadow-lg transition-all duration-300 group">
                  Explore Waitlist
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2 group-hover:translate-x-1 transition-transform duration-300">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </Button>
              </div>
            </div>
          </section>

          {/* 6. Map Section */}
          <section className="w-full py-16 sm:py-20 md:py-24">
            <div className="max-w-6xl mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="text-2xl md:text-3xl font-semibold text-[#37322F] mb-4">A Global Community of Builders</h2>
                <p className="text-[#605A57] max-w-2xl mx-auto">
                  Builders from 70+ countries are sharing their journeys and growing together
                </p>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm p-8 border border-[#E0DEDB]">
                <div className="h-80 flex items-center justify-center bg-gradient-to-br from-[#37322F]/5 to-[#37322F]/10 rounded-lg relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-64 h-64 rounded-full bg-[#37322F]/20 animate-ping opacity-20"></div>
                  </div>
                  <div className="relative z-10 text-center">
                    <div className="w-16 h-16 rounded-full bg-[#37322F] flex items-center justify-center mx-auto mb-4 animate-pulse">
                      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-[#37322F] mb-2">Interactive World Map</h3>
                    <p className="text-[#605A57]">See where builders are located around the world</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 7. Analytics + Dashboard Section */}
          <section className="w-full py-16 sm:py-20 md:py-24 bg-white border-y border-[rgba(55,50,47,0.12)]">
            <div className="max-w-6xl mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="text-2xl md:text-3xl font-semibold text-[#37322F] mb-4">Track Your Growth</h2>
                <p className="text-[#605A57] max-w-2xl mx-auto">
                  Visualize your progress with detailed analytics and insights
                </p>
              </div>
              
              <div className="flex flex-col lg:flex-row gap-10 items-center">
                <div className="flex-1">
                  <div className="bg-[#F7F5F3] rounded-xl p-6 border border-[#E0DEDB]">
                    <h3 className="font-semibold text-[#37322F] mb-4">Dashboard Features</h3>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <div className="w-5 h-5 rounded-full bg-[#37322F] flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        </div>
                        <span className="text-[#605A57]">Track project views and engagement</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-5 h-5 rounded-full bg-[#37322F] flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        </div>
                        <span className="text-[#605A57]">Measure community interactions</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-5 h-5 rounded-full bg-[#37322F] flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        </div>
                        <span className="text-[#605A57]">Improve your daily building streak</span>
                      </li>
                      <li className="flex items-start">
                        <div className="w-5 h-5 rounded-full bg-[#37322F] flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        </div>
                        <span className="text-[#605A57]">Compare progress with community benchmarks</span>
                      </li>
                    </ul>
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="bg-white border border-[#E0DEDB] rounded-xl shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-[#E0DEDB]">
                      <h3 className="font-semibold text-[#37322F]">Analytics Dashboard</h3>
                    </div>
                    <div className="p-4 h-64 flex items-center justify-center bg-gradient-to-br from-[#37322F]/5 to-[#37322F]/10">
                      <div className="text-center">
                        <div className="w-16 h-16 rounded-lg bg-[#37322F]/10 flex items-center justify-center mx-auto mb-4">
                          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#37322F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="20" x2="18" y2="10"></line>
                            <line x1="12" y1="20" x2="12" y2="4"></line>
                            <line x1="6" y1="20" x2="6" y2="14"></line>
                          </svg>
                        </div>
                        <p className="text-[#605A57]">Interactive dashboard preview</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 8. Hall of Fame Section */}
          <section className="w-full py-16 sm:py-20 md:py-24">
            <div className="max-w-6xl mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="text-2xl md:text-3xl font-semibold text-[#37322F] mb-4">Hall of Fame</h2>
                <p className="text-[#605A57] max-w-2xl mx-auto">
                  Celebrating our most outstanding community members
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
                {[1, 2, 3, 4, 5, 6].map((rank) => (
                  <div key={rank} className="bg-white rounded-xl shadow-sm p-6 border border-[#E0DEDB] hover:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02]">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 rounded-full bg-[#E0DEDB] mr-4 border-2 border-[#37322F]/20 animate-pulse"></div>
                      <div>
                        <div className="font-semibold text-[#37322F]">Top Builder {rank}</div>
                        <div className="text-sm text-[#605A57]">@builder{rank}</div>
                      </div>
                      <div className="ml-auto bg-[#37322F]/10 text-[#37322F] px-2 py-1 rounded text-xs font-medium">
                        #{rank}
                      </div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <div>
                        <div className="text-[#605A57]">Projects</div>
                        <div className="font-medium text-[#37322F]">{rank * 3}</div>
                      </div>
                      <div>
                        <div className="text-[#605A57]">XP</div>
                        <div className="font-medium text-[#37322F]">{10000 - rank * 1000}</div>
                      </div>
                      <div>
                        <div className="text-[#605A57]">Badges</div>
                        <div className="font-medium text-[#37322F]">{20 - rank}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="text-center">
                <Link href="/hall">
                  <Button variant="outline" className="h-12 px-8 border-[#37322F] text-[#37322F] hover:bg-[#37322F]/5 rounded-full font-medium text-base hover:scale-105 hover:shadow-md transition-all duration-300 group">
                    See Full Hall of Fame
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2 group-hover:translate-x-1 transition-transform duration-300">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </Button>
                </Link>
              </div>
            </div>
          </section>

          {/* 9. Call to Action Section */}
          <section className="w-full py-20 sm:py-24 md:py-32 bg-gradient-to-r from-[#37322F] to-[#37322F]/90 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSg0NSkiPjxjaXJjbGUgY3g9IjMwIiBjeT0iMzAiIHI9IjAuNSIgZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjcGF0dGVybikiLz48L3N2Zz4=')] opacity-20"></div>
            <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
              <h2 className="text-3xl md:text-4xl font-semibold text-white mb-6 animate-fade-in animate-duration-500">Ready to Build in Public?</h2>
              <p className="text-[#F7F5F3]/90 max-w-2xl mx-auto mb-10 text-lg animate-fade-in animate-duration-500 animate-delay-200">
                Join our community of builders and start showcasing your work today
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button className="h-14 px-8 bg-white text-[#37322F] hover:bg-[#F7F5F3] rounded-full font-medium text-base shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-pulse animate-duration-2000">
                  Join Waitlist
                </Button>
                <Button variant="outline" className="h-14 px-8 border-white text-white hover:bg-white/10 rounded-full font-medium text-base hover:scale-105 transition-all duration-300">
                  Sign In
                </Button>
              </div>
            </div>
          </section>

          {/* 10. Footer */}
          <footer className="w-full py-12 bg-[#37322F] text-[#F7F5F3]">
            <div className="max-w-6xl mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                <div>
                  <div className="text-xl font-semibold mb-4">Brillance</div>
                  <p className="text-[#F7F5F3]/80 text-sm">
                    A community for builders to showcase their work, track progress, and grow together.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-4">Product</h3>
                  <ul className="space-y-2 text-sm">
                    <li><Link href="/features" className="text-[#F7F5F3]/80 hover:text-white hover:underline transition-all duration-300">Features</Link></li>
                    <li><Link href="/pricing" className="text-[#F7F5F3]/80 hover:text-white hover:underline transition-all duration-300">Pricing</Link></li>
                    <li><Link href="/waitlist" className="text-[#F7F5F3]/80 hover:text-white hover:underline transition-all duration-300">Waitlist</Link></li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-4">Company</h3>
                  <ul className="space-y-2 text-sm">
                    <li><Link href="/about" className="text-[#F7F5F3]/80 hover:text-white hover:underline transition-all duration-300">About</Link></li>
                    <li><Link href="/blog" className="text-[#F7F5F3]/80 hover:text-white hover:underline transition-all duration-300">Blog</Link></li>
                    <li><Link href="/careers" className="text-[#F7F5F3]/80 hover:text-white hover:underline transition-all duration-300">Careers</Link></li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-4">Legal</h3>
                  <ul className="space-y-2 text-sm">
                    <li><Link href="/privacy" className="text-[#F7F5F3]/80 hover:text-white hover:underline transition-all duration-300">Privacy</Link></li>
                    <li><Link href="/terms" className="text-[#F7F5F3]/80 hover:text-white hover:underline transition-all duration-300">Terms</Link></li>
                    <li><Link href="/contact" className="text-[#F7F5F3]/80 hover:text-white hover:underline transition-all duration-300">Contact</Link></li>
                  </ul>
                </div>
              </div>
              
              <div className="pt-8 border-t border-[#F7F5F3]/10 flex flex-col md:flex-row justify-between items-center">
                <div className="text-sm text-[#F7F5F3]/80 mb-4 md:mb-0">
                  © {new Date().getFullYear()} Brillance. All rights reserved.
                </div>
                <div className="flex space-x-4">
                  <Link href="#" className="text-[#F7F5F3]/80 hover:text-white transition-all duration-300 hover:scale-110">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                  </Link>
                  <Link href="#" className="text-[#F7F5F3]/80 hover:text-white transition-all duration-300 hover:scale-110">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                      <rect x="2" y="9" width="4" height="12"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                  </Link>
                  <Link href="#" className="text-[#F7F5F3]/80 hover:text-white transition-all duration-300 hover:scale-110">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  )
}