"use client"

import { ChevronLeft, ChevronRight, Bell, Menu } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

interface HeaderProps {
  currentIndex: number
  totalCount: number
  onPrev: () => void
  onNext: () => void
  onMenuToggle?: () => void
}

export function Header({ currentIndex, totalCount, onPrev, onNext, onMenuToggle }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-4 py-2.5 bg-[#1a3a5c] lg:px-6">
      <div className="flex items-center gap-3">
        {/* Mobile menu toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-[#ffffff] hover:bg-[#ffffff]/10 lg:hidden"
          onClick={onMenuToggle}
          aria-label="Toggle patient sidebar"
        >
          <Menu className="h-5 w-5" />
        </Button>
        <h1 className="text-lg font-bold tracking-wide text-[#ffffff] lg:text-xl">Kalaam</h1>
      </div>

      <div className="flex items-center gap-3 lg:gap-5">
        <div className="flex items-center gap-1.5 rounded-full border border-[#ffffff]/20 bg-[#ffffff]/10 px-3 py-1 lg:px-4 lg:py-1.5">
          <Button
            variant="ghost"
            size="icon"
            className="h-5 w-5 text-[#ffffff] hover:bg-[#ffffff]/10 lg:h-6 lg:w-6"
            onClick={onPrev}
            aria-label="Previous patient"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </Button>
          <span className="text-xs font-medium text-[#ffffff] tabular-nums lg:text-sm">
            {currentIndex} of {totalCount}
          </span>
          <Button
            variant="ghost"
            size="icon"
            className="h-5 w-5 text-[#ffffff] hover:bg-[#ffffff]/10 lg:h-6 lg:w-6"
            onClick={onNext}
            aria-label="Next patient"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="relative h-8 w-8 text-[#ffffff] hover:bg-[#ffffff]/10"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4 lg:h-5 lg:w-5" />
        </Button>

        <div className="flex items-center gap-2 lg:gap-3">
          <Avatar className="h-8 w-8 bg-[#d69e2e] lg:h-9 lg:w-9">
            <AvatarFallback className="bg-[#d69e2e] text-[#ffffff] text-xs font-semibold lg:text-sm">
              AU
            </AvatarFallback>
          </Avatar>
          <div className="text-right hidden sm:block">
            <p className="text-xs font-medium text-[#ffffff] leading-tight lg:text-sm">Admin User</p>
            <p className="text-[10px] text-[#ffffff]/70 lg:text-xs">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  )
}
