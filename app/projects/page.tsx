"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowUpRight, Filter, Layers, ListChecks, Plus, Search, Settings, Star, Users, Moon, Sun } from "lucide-react"
import { useRouter } from "next/navigation"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useTheme } from "next-themes"

interface Project {
  id: string
  name: string
  key: string
  issues: number
  members: number
  starred: boolean
  description?: string
  lastUpdated: string
}

export default function ProjectsPage() {
  const router = useRouter()
  const { theme, setTheme } = useTheme()

  const [projects, setProjects] = useState<Project[]>([
    {
      id: "1",
      name: "Website Redesign",
      key: "WEB",
      issues: 24,
      members: 8,
      starred: true,
      lastUpdated: "2d ago",
      description: "Complete overhaul of the company website with new design system",
    },
    {
      id: "2",
      name: "Mobile App Development",
      key: "MOB",
      issues: 36,
      members: 12,
      starred: false,
      lastUpdated: "1d ago",
      description: "Native mobile application for iOS and Android",
    },
    {
      id: "3",
      name: "API Integration",
      key: "API",
      issues: 18,
      members: 5,
      starred: true,
      lastUpdated: "3d ago",
      description: "Integration with third-party APIs and services",
    },
    {
      id: "4",
      name: "Customer Portal",
      key: "CUS",
      issues: 42,
      members: 10,
      starred: false,
      lastUpdated: "5d ago",
      description: "Self-service portal for customers to manage their accounts",
    },
    {
      id: "5",
      name: "Internal Dashboard",
      key: "INT",
      issues: 15,
      members: 6,
      starred: false,
      lastUpdated: "1w ago",
      description: "Analytics dashboard for internal teams",
    },
    {
      id: "6",
      name: "Marketing Campaign",
      key: "MKT",
      issues: 29,
      members: 7,
      starred: true,
      lastUpdated: "4d ago",
      description: "Q4 marketing campaign for new product launch",
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [newProject, setNewProject] = useState({
    name: "",
    key: "",
    description: "",
  })
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)

  // Filter projects based on search term
  const filteredProjects = projects.filter(
    (project) =>
      project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.key.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  // Toggle star status
  const toggleStar = (projectId: string) => {
    setProjects(
      projects.map((project) => (project.id === projectId ? { ...project, starred: !project.starred } : project)),
    )
  }

  // Create new project
  const handleCreateProject = () => {
    if (newProject.name && newProject.key) {
      const newId = (projects.length + 1).toString()
      const project: Project = {
        id: newId,
        name: newProject.name,
        key: newProject.key.toUpperCase(),
        issues: 0,
        members: 1,
        starred: false,
        description: newProject.description,
        lastUpdated: "Just now",
      }

      setProjects([...projects, project])
      setNewProject({ name: "", key: "", description: "" })
      setIsDialogOpen(false)
    }
  }

  // Open project
  const openProject = (project: Project) => {
    setSelectedProject(project)
    router.push(`/boards?project=${project.id}`)
  }

  // Open settings
  const openSettings = (project: Project) => {
    setSelectedProject(project)
    setIsSettingsOpen(true)
  }

  // Update project settings
  const updateProjectSettings = () => {
    if (selectedProject) {
      setProjects(projects.map((project) => (project.id === selectedProject.id ? selectedProject : project)))
      setIsSettingsOpen(false)
    }
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Layers className="h-6 w-6" />
          <span>ProjectHub</span>
        </Link>
        <nav className="hidden flex-1 items-center gap-6 text-sm md:flex">
          <Link href="/projects" className="font-medium text-primary">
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
          <Button variant="outline" size="sm" className="hidden md:flex" onClick={() => setIsDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Create
          </Button>
          <Button size="sm" className="hidden md:flex" onClick={() => router.push("/create-issue")}>
            <Plus className="mr-2 h-4 w-4" />
            Create Issue
          </Button>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Projects</h1>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search projects..."
                className="w-[200px] pl-8 md:w-[260px]"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
              <span className="sr-only">Filter</span>
            </Button>
            <Button onClick={() => setIsDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              New Project
            </Button>
          </div>
        </div>

        <Tabs defaultValue="all" className="mb-6">
          <TabsList>
            <TabsTrigger value="all">All Projects</TabsTrigger>
            <TabsTrigger value="recent">Recent</TabsTrigger>
            <TabsTrigger value="starred">Starred</TabsTrigger>
          </TabsList>
          <TabsContent value="all" className="mt-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <Card key={project.id}>
                  <CardHeader className="flex flex-row items-start justify-between pb-2">
                    <div>
                      <CardTitle className="text-lg">{project.name}</CardTitle>
                      <CardDescription>
                        {project.key} • Updated {project.lastUpdated}
                      </CardDescription>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-muted-foreground"
                      onClick={() => toggleStar(project.id)}
                    >
                      {project.starred ? (
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ) : (
                        <Star className="h-4 w-4" />
                      )}
                      <span className="sr-only">Star</span>
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <ListChecks className="h-4 w-4 text-muted-foreground" />
                        <span>{project.issues} issues</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{project.members} members</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button variant="ghost" size="sm" onClick={() => openSettings(project)}>
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => openProject(project)}>
                      <ArrowUpRight className="mr-2 h-4 w-4" />
                      Open
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="recent" className="mt-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.slice(0, 3).map((project) => (
                <Card key={project.id}>
                  <CardHeader className="flex flex-row items-start justify-between pb-2">
                    <div>
                      <CardTitle className="text-lg">{project.name}</CardTitle>
                      <CardDescription>
                        {project.key} • Updated {project.lastUpdated}
                      </CardDescription>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-muted-foreground"
                      onClick={() => toggleStar(project.id)}
                    >
                      {project.starred ? (
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ) : (
                        <Star className="h-4 w-4" />
                      )}
                      <span className="sr-only">Star</span>
                    </Button>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <ListChecks className="h-4 w-4 text-muted-foreground" />
                        <span>{project.issues} issues</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{project.members} members</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button variant="ghost" size="sm" onClick={() => openSettings(project)}>
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => openProject(project)}>
                      <ArrowUpRight className="mr-2 h-4 w-4" />
                      Open
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="starred" className="mt-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects
                .filter((p) => p.starred)
                .map((project) => (
                  <Card key={project.id}>
                    <CardHeader className="flex flex-row items-start justify-between pb-2">
                      <div>
                        <CardTitle className="text-lg">{project.name}</CardTitle>
                        <CardDescription>
                          {project.key} • Updated {project.lastUpdated}
                        </CardDescription>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-muted-foreground"
                        onClick={() => toggleStar(project.id)}
                      >
                        {project.starred ? (
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ) : (
                          <Star className="h-4 w-4" />
                        )}
                        <span className="sr-only">Star</span>
                      </Button>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <ListChecks className="h-4 w-4 text-muted-foreground" />
                          <span>{project.issues} issues</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span>{project.members} members</span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                      <Button variant="ghost" size="sm" onClick={() => openSettings(project)}>
                        <Settings className="mr-2 h-4 w-4" />
                        Settings
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => openProject(project)}>
                        <ArrowUpRight className="mr-2 h-4 w-4" />
                        Open
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Create Project Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Create New Project</DialogTitle>
            <DialogDescription>Enter the details for your new project.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={newProject.name}
                onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                className="col-span-3"
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="key" className="text-right">
                Key
              </Label>
              <Input
                id="key"
                value={newProject.key}
                onChange={(e) => setNewProject({ ...newProject, key: e.target.value })}
                className="col-span-3"
                placeholder="e.g. PRJ"
                maxLength={5}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="description" className="text-right">
                Description
              </Label>
              <Textarea
                id="description"
                value={newProject.description}
                onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                className="col-span-3"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateProject}>Create Project</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Project Settings Dialog */}
      <Dialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Project Settings</DialogTitle>
            <DialogDescription>Update the settings for {selectedProject?.name}</DialogDescription>
          </DialogHeader>
          {selectedProject && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-name" className="text-right">
                  Name
                </Label>
                <Input
                  id="edit-name"
                  value={selectedProject.name}
                  onChange={(e) => setSelectedProject({ ...selectedProject, name: e.target.value })}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-key" className="text-right">
                  Key
                </Label>
                <Input
                  id="edit-key"
                  value={selectedProject.key}
                  onChange={(e) => setSelectedProject({ ...selectedProject, key: e.target.value.toUpperCase() })}
                  className="col-span-3"
                  maxLength={5}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-description" className="text-right">
                  Description
                </Label>
                <Textarea
                  id="edit-description"
                  value={selectedProject.description || ""}
                  onChange={(e) => setSelectedProject({ ...selectedProject, description: e.target.value })}
                  className="col-span-3"
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsSettingsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={updateProjectSettings}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

