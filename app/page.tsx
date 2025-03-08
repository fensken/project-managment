"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Clock, Layers, ListChecks, Plus, Users, Sun, Moon } from "lucide-react"
import { useTheme } from "next-themes"

export default function Dashboard() {
  const { setTheme, theme } = useTheme()

  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Layers className="h-6 w-6" />
          <span>ProjectHub</span>
        </Link>
        <nav className="hidden flex-1 items-center gap-6 text-sm md:flex">
          <Link href="/projects" className="font-medium transition-colors hover:text-primary">
            Projects
          </Link>
          <Link href="/boards" className="font-medium transition-colors hover:text-primary">
            Boards
          </Link>
          <Link href="/backlog" className="font-medium transition-colors hover:text-primary">
            Backlog
          </Link>
          <Link href="/reports" className="font-medium transition-colors hover:text-primary">
            Reports
          </Link>
          <Link href="/drawing" className="font-medium transition-colors hover:text-primary">
            Drawing
          </Link>
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="mr-2"
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            <span className="sr-only">Toggle theme</span>
          </Button>
          <Button variant="outline" size="sm" className="hidden md:flex">
            <Plus className="mr-2 h-4 w-4" />
            Create
          </Button>
          <Button size="sm" className="hidden md:flex">
            <Plus className="mr-2 h-4 w-4" />
            Create Issue
          </Button>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
              <Layers className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">+2 from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Open Issues</CardTitle>
              <ListChecks className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">64</div>
              <p className="text-xs text-muted-foreground">+12 new this week</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Completed Issues</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">128</div>
              <p className="text-xs text-muted-foreground">+24 this sprint</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Team Members</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs text-muted-foreground">+3 new this month</p>
            </CardContent>
          </Card>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <Card className="col-span-4">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your team's activity across all projects</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      {i % 3 === 0 ? (
                        <CheckCircle className="h-4 w-4 text-primary" />
                      ) : i % 2 === 0 ? (
                        <Clock className="h-4 w-4 text-amber-500" />
                      ) : (
                        <Plus className="h-4 w-4 text-blue-500" />
                      )}
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {i % 3 === 0 ? "Issue resolved" : i % 2 === 0 ? "Status updated" : "New issue created"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {i % 3 === 0
                          ? "PROJ-123: Fix login page bug"
                          : i % 2 === 0
                            ? "PROJ-456: Update user profile moved to In Progress"
                            : "PROJ-789: Add export functionality"}
                      </p>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {i === 1 ? "Just now" : i === 2 ? "2h ago" : i === 3 ? "Yesterday" : `${i} days ago`}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="col-span-3">
            <CardHeader>
              <CardTitle>Sprint Progress</CardTitle>
              <CardDescription>Current sprint ends in 8 days</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500" />
                  <span className="text-sm">To Do</span>
                </div>
                <span className="text-sm font-medium">8</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <span className="text-sm">In Progress</span>
                </div>
                <span className="text-sm font-medium">12</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-sm">Done</span>
                </div>
                <span className="text-sm font-medium">16</span>
              </div>
              <div className="space-y-2">
                <div className="text-sm font-medium">Sprint Burndown</div>
                <div className="h-24 w-full rounded-lg bg-muted/30 flex items-end p-2">
                  {[40, 35, 38, 30, 25, 20, 15].map((height, i) => (
                    <div key={i} className="flex-1 mx-0.5 bg-primary/80 rounded-sm" style={{ height: `${height}%` }} />
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}

