"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, Layers, Plus, RefreshCw, Share2, Sun, Moon } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useTheme } from "next-themes"

export default function ReportsPage() {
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
          <Link href="/reports" className="font-medium text-primary">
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
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Reports & Analytics</h1>
            <p className="text-sm text-muted-foreground">Track project progress and team performance</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh
            </Button>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Select defaultValue="website">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select project" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="website">Website Redesign</SelectItem>
                <SelectItem value="mobile">Mobile App</SelectItem>
                <SelectItem value="api">API Integration</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="sprint3">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select sprint" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sprint1">Sprint 1</SelectItem>
                <SelectItem value="sprint2">Sprint 2</SelectItem>
                <SelectItem value="sprint3">Sprint 3 (Current)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Tabs defaultValue="overview" className="mb-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="velocity">Velocity</TabsTrigger>
            <TabsTrigger value="burndown">Burndown</TabsTrigger>
            <TabsTrigger value="issues">Issues</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="mt-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Sprint Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">67%</div>
                  <p className="text-xs text-muted-foreground">8 days remaining</p>
                  <div className="mt-4 h-2 w-full rounded-full bg-muted">
                    <div className="h-2 rounded-full bg-primary" style={{ width: "67%" }}></div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Completed Story Points</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">42 / 65</div>
                  <p className="text-xs text-muted-foreground">23 points remaining</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Issues by Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">36</div>
                  <div className="mt-4 grid grid-cols-4 gap-2 text-xs">
                    <div className="flex flex-col items-center">
                      <div className="h-2 w-full rounded-full bg-blue-500"></div>
                      <span className="mt-1">8 Todo</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="h-2 w-full rounded-full bg-amber-500"></div>
                      <span className="mt-1">12 In Progress</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="h-2 w-full rounded-full bg-purple-500"></div>
                      <span className="mt-1">6 Review</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="h-2 w-full rounded-full bg-green-500"></div>
                      <span className="mt-1">10 Done</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Team Velocity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">28 pts</div>
                  <p className="text-xs text-muted-foreground">+4 from last sprint</p>
                </CardContent>
              </Card>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <Card className="col-span-1">
                <CardHeader>
                  <CardTitle>Sprint Burndown</CardTitle>
                  <CardDescription>Tracking remaining work over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] w-full rounded-lg bg-muted/30 flex items-end p-4">
                    <div className="flex h-full w-full items-end gap-2">
                      {[65, 58, 52, 45, 42, 42, 42, 0, 0, 0].map((height, i) => (
                        <div key={i} className="relative flex h-full flex-1 flex-col justify-end">
                          <div
                            className="w-full bg-primary rounded-sm"
                            style={{ height: `${(height / 65) * 100}%` }}
                          ></div>
                          <span className="mt-1 text-center text-xs">{i + 1}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="col-span-1">
                <CardHeader>
                  <CardTitle>Issues by Priority</CardTitle>
                  <CardDescription>Distribution of issues by priority level</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex h-[300px] items-center justify-center">
                    <div className="relative h-40 w-40">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-xl font-bold">36</div>
                          <div className="text-xs text-muted-foreground">Total Issues</div>
                        </div>
                      </div>
                      <svg className="h-full w-full" viewBox="0 0 100 100">
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="#f43f5e"
                          strokeWidth="20"
                          strokeDasharray="25 75"
                          strokeDashoffset="25"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="#fb923c"
                          strokeWidth="20"
                          strokeDasharray="30 70"
                          strokeDashoffset="0"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="#facc15"
                          strokeWidth="20"
                          strokeDasharray="25 75"
                          strokeDashoffset="-30"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="#3b82f6"
                          strokeWidth="20"
                          strokeDasharray="15 85"
                          strokeDashoffset="-55"
                        />
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="#22c55e"
                          strokeWidth="20"
                          strokeDasharray="5 95"
                          strokeDashoffset="-70"
                        />
                      </svg>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-5 gap-2 text-xs">
                    <div className="flex flex-col items-center">
                      <div className="h-2 w-full rounded-full bg-red-500"></div>
                      <span className="mt-1">Highest (5)</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="h-2 w-full rounded-full bg-orange-400"></div>
                      <span className="mt-1">High (8)</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="h-2 w-full rounded-full bg-yellow-400"></div>
                      <span className="mt-1">Medium (12)</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="h-2 w-full rounded-full bg-blue-500"></div>
                      <span className="mt-1">Low (8)</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="h-2 w-full rounded-full bg-green-500"></div>
                      <span className="mt-1">Lowest (3)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          <TabsContent value="velocity" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Team Velocity</CardTitle>
                <CardDescription>Story points completed per sprint</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[400px] w-full rounded-lg bg-muted/30 flex items-end p-4">
                  <div className="flex h-full w-full items-end gap-4">
                    {[18, 22, 24, 20, 28].map((height, i) => (
                      <div key={i} className="relative flex h-full flex-1 flex-col justify-end">
                        <div
                          className="w-full bg-primary rounded-sm"
                          style={{ height: `${(height / 30) * 100}%` }}
                        ></div>
                        <div className="mt-2 text-center">
                          <div className="font-medium">{height}</div>
                          <div className="text-xs text-muted-foreground">Sprint {i + 1}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="burndown" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Sprint Burndown</CardTitle>
                <CardDescription>Tracking remaining work over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[400px] w-full rounded-lg bg-muted/30 p-4">
                  <div className="h-full w-full relative">
                    {/* Ideal burndown line */}
                    <div className="absolute top-0 left-0 h-full w-full">
                      <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <line x1="0" y1="0" x2="100" y2="100" stroke="#d4d4d8" strokeWidth="2" strokeDasharray="4" />
                      </svg>
                    </div>

                    {/* Actual burndown line */}
                    <div className="absolute top-0 left-0 h-full w-full">
                      <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <polyline
                          points="0,0 10,10 20,15 30,30 40,35 50,35 60,35 70,50 80,65 90,85 100,100"
                          fill="none"
                          stroke="#3b82f6"
                          strokeWidth="3"
                        />
                      </svg>
                    </div>

                    {/* Day markers */}
                    <div className="absolute bottom-0 left-0 w-full flex justify-between text-xs text-muted-foreground">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((day) => (
                        <div key={day} className="text-center">
                          Day {day}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="issues" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Issues Created vs Resolved</CardTitle>
                <CardDescription>Tracking issue creation and resolution over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[400px] w-full rounded-lg bg-muted/30 p-4">
                  <div className="h-full w-full relative">
                    {/* Created issues line */}
                    <div className="absolute top-0 left-0 h-full w-full">
                      <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <polyline
                          points="0,80 10,75 20,65 30,60 40,50 50,45 60,35 70,30 80,25 90,20 100,15"
                          fill="none"
                          stroke="#f43f5e"
                          strokeWidth="3"
                        />
                      </svg>
                    </div>

                    {/* Resolved issues line */}
                    <div className="absolute top-0 left-0 h-full w-full">
                      <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <polyline
                          points="0,90 10,85 20,80 30,70 40,65 50,55 60,45 70,40 80,30 90,25 100,20"
                          fill="none"
                          stroke="#22c55e"
                          strokeWidth="3"
                        />
                      </svg>
                    </div>

                    {/* Week markers */}
                    <div className="absolute bottom-0 left-0 w-full flex justify-between text-xs text-muted-foreground">
                      {["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"].map((week, i) => (
                        <div key={i} className="text-center" style={{ left: `${i * 25}%` }}>
                          {week}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-center gap-8">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-500"></div>
                    <span className="text-sm">Created (85)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-green-500"></div>
                    <span className="text-sm">Resolved (72)</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

