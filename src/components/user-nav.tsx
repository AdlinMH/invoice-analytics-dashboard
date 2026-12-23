"use client"

import { LinkedInLogoIcon, GitHubLogoIcon } from "@radix-ui/react-icons"

import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useCallback } from "react"

export function UserNav() {
  const gotoLinkedId = useCallback(() => {
    window.open("https://www.linkedin.com/in/adlin-mohamad-hasri/", "_blank")
  }, [])

  const gotoRepo = useCallback(() => {
    window.open("https://github.com/AdlinMH/invoice-analytics-dashboard", "_blank")
  }, [])

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="flex items-center space-x-2">
          <small className="text-normal font-medium tracking-tight">
            Adlin Mohamad Hasri
          </small>

          <Button variant="ghost" className="relative h-8 w-8 rounded-full">
            <Avatar className="h-8 w-8">
              <AvatarFallback>AM</AvatarFallback>
            </Avatar>
          </Button>
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={gotoLinkedId}>
            LinkedIn
            <DropdownMenuShortcut>
              <LinkedInLogoIcon />
            </DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={gotoRepo}>
          Source code
          <DropdownMenuShortcut>
            <GitHubLogoIcon />
          </DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}