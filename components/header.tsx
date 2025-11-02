import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="w-full border-b border-[#37322f]/6 bg-[#f7f5f3]">
      <div className="max-w-[1060px] mx-auto px-4">
        <nav className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-[#37322f] font-semibold text-lg">Brillance</Link>
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/dashboard" className="text-[#37322f] hover:text-[#37322f]/80 text-sm font-medium">Dashboard</Link>
              <Link href="/leaderboard" className="text-[#37322f] hover:text-[#37322f]/80 text-sm font-medium">Leaderboard</Link>
              <Link href="/map" className="text-[#37322f] hover:text-[#37322f]/80 text-sm font-medium">Map</Link>
              <Link href="/search" className="text-[#37322f] hover:text-[#37322f]/80 text-sm font-medium">Search</Link>
              <Link href="/hall" className="text-[#37322f] hover:text-[#37322f]/80 text-sm font-medium">Hall of Fame</Link>
              <Link href="/gamification" className="text-[#37322f] hover:text-[#37322f]/80 text-sm font-medium">Gamification</Link>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="ghost" className="text-[#37322f] hover:bg-[#37322f]/5 hidden sm:flex">
              Sign In
            </Button>
            <Button className="bg-[#37322f] hover:bg-[#37322f]/90 text-white text-sm h-9 px-4 rounded-full">
              Join Waitlist
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}