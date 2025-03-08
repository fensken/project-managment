"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  ArrowDown,
  ArrowUp,
  Filter,
  Layers,
  MoreHorizontal,
  Plus,
  Search,
  Moon,
  Sun,
  Pencil,
  ArrowUpDown,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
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
import { useToast } from "@/hooks/use-toast"
import { useTheme } from "next-themes"

// Define issue types
type Priority = "highest" | "high" | "medium" | "low" | "lowest"
type Status = "todo" | "inprogress" | "review" | "done"

interface Issue {
  id: string
  title: string
  description: string
  priority: Priority
  status: Status
  assignee?: {
    name: string
    avatar?: string
    initials: string
  }
  epic?: string
  storyPoints?: number
  selected?: boolean
}

interface User {
  id: string
  name: string
  initials: string
  avatar?: string
}

export default function BacklogPage() {
  const router = useRouter()
  const { toast } = useToast()
  const { theme, setTheme } = useTheme()

  // Sample users data
  const users: User[] = [
    { id: "1", name: "Alex Johnson", initials: "AJ" },
    { id: "2", name: "Sarah Miller", initials: "SM" },
    { id: "3", name: "David Chen", initials: "DC" },
    { id: "4", name: "Emily Wilson", initials: "EW" },
    { id: "5", name: "James Taylor", initials: "JT" },
  ]

  // Sample epics data
  const epics = [
    "User Authentication",
    "UI Improvements",
    "Performance",
    "User Experience",
    "Documentation",
    "Search",
    "Bug Fixes",
  ]

  // Sample data
  const [issues, setIssues] = useState<Issue[]>([
    {
      id: "WEB-123",
      title: "Implement login page design",
      description: "Create the UI for the new login page based on the design mockups",
      priority: "high",
      status: "todo",
      assignee: {
        name: "Alex Johnson",
        initials: "AJ",
      },
      epic: "User Authentication",
      storyPoints: 5,
      selected: false,
    },
    {
      id: "WEB-124",
      title: "Fix responsive layout issues",
      description: "Address the layout problems on mobile devices",
      priority: "highest",
      status: "inprogress",
      assignee: {
        name: "Sarah Miller",
        initials: "SM",
      },
      epic: "UI Improvements",
      storyPoints: 3,
      selected: false,
    },
    {
      id: "WEB-125",
      title: "Optimize image loading",
      description: "Implement lazy loading for images to improve performance",
      priority: "medium",
      status: "inprogress",
      assignee: {
        name: "David Chen",
        initials: "DC",
      },
      epic: "Performance",
      storyPoints: 8,
      selected: false,
    },
    {
      id: "WEB-126",
      title: "Add form validation",
      description: "Implement client-side validation for all forms",
      priority: "medium",
      status: "review",
      assignee: {
        name: "Emily Wilson",
        initials: "EW",
      },
      epic: "User Experience",
      storyPoints: 5,
      selected: false,
    },
    {
      id: "WEB-127",
      title: "Update API documentation",
      description: "Update the API docs with the new endpoints",
      priority: "low",
      status: "done",
      assignee: {
        name: "James Taylor",
        initials: "JT",
      },
      epic: "Documentation",
      storyPoints: 2,
      selected: false,
    },
    {
      id: "WEB-128",
      title: "Fix search functionality",
      description: "Address the issues with the search feature",
      priority: "high",
      status: "todo",
      assignee: {
        name: "Alex Johnson",
        initials: "AJ",
      },
      epic: "Search",
      storyPoints: 8,
      selected: false,
    },
    {
      id: "WEB-129",
      title: "Implement dark mode",
      description: "Add dark mode support to the application",
      priority: "low",
      status: "todo",
      epic: "UI Improvements",
      storyPoints: 5,
      selected: false,
    },
    {
      id: "WEB-130",
      title: "Refactor authentication logic",
      description: "Clean up and optimize the authentication code",
      priority: "medium",
      status: "review",
      assignee: {
        name: "Sarah Miller",
        initials: "SM",
      },
      epic: "User Authentication",
      storyPoints: 8,
      selected: false,
    },
    {
      id: "WEB-131",
      title: "Fix broken links",
      description: "Address all 404 errors from broken links",
      priority: "high",
      status: "done",
      assignee: {
        name: "David Chen",
        initials: "DC",
      },
      epic: "Bug Fixes",
      storyPoints: 3,
      selected: false,
    },
  ])

  // State for filtering
  const [statusFilter, setStatusFilter] = useState("all")
  const [epicFilter, setEpicFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  // State for editing
  const [editingIssue, setEditingIssue] = useState<Issue | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  // State for assigning
  const [assigningIssue, setAssigningIssue] = useState<Issue | null>(null)
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false)

  // State for changing status
  const [changingStatusIssue, setChangingStatusIssue] = useState<Issue | null>(null)
  const [isStatusDialogOpen, setIsStatusDialogOpen] = useState(false)

  // State for sprint creation
  const [isSprintDialogOpen, setIsSprintDialogOpen] = useState(false)
  const [newSprintName, setNewSprintName] = useState("")

  // State for moving to sprint
  const [isMoveToSprintDialogOpen, setIsMoveToSprintDialogOpen] = useState(false)
  const [sprints, setSprints] = useState([
    { id: "1", name: "Sprint 1" },
    { id: "2", name: "Sprint 2" },
  ])
  const [selectedSprint, setSelectedSprint] = useState("")

  // State for sorting
  const [sortColumn, setSortColumn] = useState<string | null>(null)
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")

  // Filter issues based on filters and search
  const filteredIssues = issues.filter((issue) => {
    // Filter by status
    if (statusFilter !== "all" && issue.status !== statusFilter) {
      return false
    }

    // Filter by epic
    if (epicFilter !== "all" && issue.epic !== epicFilter) {
      return false
    }

    // Filter by search term
    if (
      searchTerm &&
      !issue.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !issue.id.toLowerCase().includes(searchTerm.toLowerCase())
    ) {
      return false
    }

    return true
  })

  // Function to sort issues
  const sortedIssues = [...filteredIssues].sort((a, b) => {
    if (!sortColumn) return 0

    const direction = sortDirection === "asc" ? 1 : -1

    switch (sortColumn) {
      case "id":
        return a.id.localeCompare(b.id) * direction
      case "title":
        return a.title.localeCompare(b.title) * direction
      case "priority":
        const priorityOrder = { highest: 5, high: 4, medium: 3, low: 2, lowest: 1 }
        return (priorityOrder[a.priority] - priorityOrder[b.priority]) * direction
      case "status":
        const statusOrder = { todo: 1, inprogress: 2, review: 3, done: 4 }
        return (statusOrder[a.status] - statusOrder[b.status]) * direction
      case "assignee":
        const aName = a.assignee?.name || ""
        const bName = b.assignee?.name || ""
        return aName.localeCompare(bName) * direction
      case "epic":
        const aEpic = a.epic || ""
        const bEpic = b.epic || ""
        return aEpic.localeCompare(bEpic) * direction
      case "storyPoints":
        const aPoints = a.storyPoints || 0
        const bPoints = b.storyPoints || 0
        return (aPoints - bPoints) * direction
      default:
        return 0
    }
  })

  // Function to handle sorting
  const handleSort = (column: string) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortColumn(column)
      setSortDirection("asc")
    }
  }

  // Function to render priority icon
  const renderPriorityIcon = (priority: Priority) => {
    switch (priority) {
      case "highest":
        return <ArrowUp className="h-4 w-4 text-red-500" />
      case "high":
        return <ArrowUp className="h-4 w-4 text-orange-500" />
      case "medium":
        return <ArrowDown className="h-4 w-4 text-yellow-500" />
      case "low":
        return <ArrowDown className="h-4 w-4 text-blue-500" />
      case "lowest":
        return <ArrowDown className="h-4 w-4 text-green-500" />
    }
  }

  // Function to render status badge
  const renderStatusBadge = (status: Status) => {
    switch (status) {
      case "todo":
        return (
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
            To Do
          </Badge>
        )
      case "inprogress":
        return (
          <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
            In Progress
          </Badge>
        )
      case "review":
        return (
          <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
            Review
          </Badge>
        )
      case "done":
        return (
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            Done
          </Badge>
        )
    }
  }

  // Toggle issue selection
  const toggleIssueSelection = (id: string) => {
    setIssues(issues.map((issue) => (issue.id === id ? { ...issue, selected: !issue.selected } : issue)))
  }

  // Toggle all issues selection
  const toggleAllIssues = (selected: boolean) => {
    setIssues(issues.map((issue) => ({ ...issue, selected })))
  }

  // Check if all issues are selected
  const allIssuesSelected = filteredIssues.length > 0 && filteredIssues.every((issue) => issue.selected)

  // Count selected issues
  const selectedIssuesCount = issues.filter((issue) => issue.selected).length

  // Edit issue
  const handleEditIssue = (issue: Issue) => {
    setEditingIssue({ ...issue })
    setIsEditDialogOpen(true)
  }

  // Save edited issue
  const saveEditedIssue = () => {
    if (editingIssue) {
      setIssues(issues.map((issue) => (issue.id === editingIssue.id ? editingIssue : issue)))
      setIsEditDialogOpen(false)
      setEditingIssue(null)

      toast({
        title: "Success",
        description: "Issue updated successfully",
      })
    }
  }

  // Assign issue
  const handleAssignIssue = (issue: Issue) => {
    setAssigningIssue({ ...issue })
    setIsAssignDialogOpen(true)
  }

  // Save assigned issue
  const saveAssignedIssue = (userId: string) => {
    if (assigningIssue) {
      const user = users.find((u) => u.id === userId)

      setIssues(
        issues.map((issue) =>
          issue.id === assigningIssue.id
            ? {
                ...issue,
                assignee: user
                  ? {
                      name: user.name,
                      initials: user.initials,
                      avatar: user.avatar,
                    }
                  : undefined,
              }
            : issue,
        ),
      )

      setIsAssignDialogOpen(false)
      setAssigningIssue(null)

      toast({
        title: "Success",
        description: user ? `Issue assigned to ${user.name}` : "Issue unassigned",
      })
    }
  }

  // Change issue status
  const handleChangeStatus = (issue: Issue) => {
    setChangingStatusIssue({ ...issue })
    setIsStatusDialogOpen(true)
  }

  // Save status change
  const saveStatusChange = (status: Status) => {
    if (changingStatusIssue) {
      setIssues(issues.map((issue) => (issue.id === changingStatusIssue.id ? { ...issue, status } : issue)))

      setIsStatusDialogOpen(false)
      setChangingStatusIssue(null)

      toast({
        title: "Success",
        description: `Issue status updated to ${status}`,
      })
    }
  }

  // Delete issue
  const handleDeleteIssue = (id: string) => {
    setIssues(issues.filter((issue) => issue.id !== id))

    toast({
      title: "Success",
      description: "Issue deleted successfully",
    })
  }

  // Create sprint
  const handleCreateSprint = () => {
    if (newSprintName) {
      const newSprint = {
        id: (sprints.length + 1).toString(),
        name: newSprintName,
      }

      setSprints([...sprints, newSprint])
      setNewSprintName("")
      setIsSprintDialogOpen(false)

      toast({
        title: "Success",
        description: `Sprint "${newSprintName}" created successfully`,
      })
    }
  }

  // Move to sprint
  const handleMoveToSprint = () => {
    if (selectedSprint && selectedIssuesCount > 0) {
      const sprint = sprints.find((s) => s.id === selectedSprint)

      if (sprint) {
        toast({
          title: "Success",
          description: `${selectedIssuesCount} issues moved to ${sprint.name}`,
        })

        // In a real app, we would update the issues with the sprint ID
        // For now, we'll just show a success message

        // Unselect all issues
        setIssues(issues.map((issue) => ({ ...issue, selected: false })))
        setIsMoveToSprintDialogOpen(false)
        setSelectedSprint("")
      }
    }
  }

  // Create new issue
  const handleCreateIssue = () => {
    router.push("/create-issue")
  }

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
          <Link href="/backlog" className="font-medium text-primary">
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
          <Button variant="outline" size="sm" className="hidden md:flex" onClick={() => setIsSprintDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Create Sprint
          </Button>
          <Button size="sm" className="hidden md:flex" onClick={handleCreateIssue}>
            <Plus className="mr-2 h-4 w-4" />
            Create Issue
          </Button>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Website Redesign Backlog</h1>
            <p className="text-sm text-muted-foreground">Manage and prioritize your project issues</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search issues..."
                className="w-[200px] pl-8 md:w-[260px]"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="h-4 w-4" />
              <span className="sr-only">Filter</span>
            </Button>
            <Button onClick={handleCreateIssue}>
              <Plus className="mr-2 h-4 w-4" />
              Create Issue
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Select defaultValue="all" onValueChange={(value) => setStatusFilter(value)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Issues</SelectItem>
                <SelectItem value="todo">To Do</SelectItem>
                <SelectItem value="inprogress">In Progress</SelectItem>
                <SelectItem value="review">Review</SelectItem>
                <SelectItem value="done">Done</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all" onValueChange={(value) => setEpicFilter(value)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by epic" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Epics</SelectItem>
                {epics.map((epic, index) => (
                  <SelectItem key={index} value={epic}>
                    {epic}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsSprintDialogOpen(true)}>
              Create Sprint
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsMoveToSprintDialogOpen(true)}
              disabled={selectedIssuesCount === 0}
            >
              Move to Sprint {selectedIssuesCount > 0 && `(${selectedIssuesCount})`}
            </Button>
          </div>
        </div>

        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[40px]">
                  <Checkbox checked={allIssuesSelected} onCheckedChange={(checked) => toggleAllIssues(!!checked)} />
                </TableHead>
                <TableHead className="w-[100px]">
                  <div className="flex items-center cursor-pointer" onClick={() => handleSort("id")}>
                    ID
                    {sortColumn === "id" && (
                      <ArrowUpDown className={`ml-1 h-4 w-4 ${sortDirection === "desc" ? "rotate-180" : ""}`} />
                    )}
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex items-center cursor-pointer" onClick={() => handleSort("title")}>
                    Title
                    {sortColumn === "title" && (
                      <ArrowUpDown className={`ml-1 h-4 w-4 ${sortDirection === "desc" ? "rotate-180" : ""}`} />
                    )}
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex items-center cursor-pointer" onClick={() => handleSort("priority")}>
                    Priority
                    {sortColumn === "priority" && (
                      <ArrowUpDown className={`ml-1 h-4 w-4 ${sortDirection === "desc" ? "rotate-180" : ""}`} />
                    )}
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex items-center cursor-pointer" onClick={() => handleSort("status")}>
                    Status
                    {sortColumn === "status" && (
                      <ArrowUpDown className={`ml-1 h-4 w-4 ${sortDirection === "desc" ? "rotate-180" : ""}`} />
                    )}
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex items-center cursor-pointer" onClick={() => handleSort("assignee")}>
                    Assignee
                    {sortColumn === "assignee" && (
                      <ArrowUpDown className={`ml-1 h-4 w-4 ${sortDirection === "desc" ? "rotate-180" : ""}`} />
                    )}
                  </div>
                </TableHead>
                <TableHead>
                  <div className="flex items-center cursor-pointer" onClick={() => handleSort("epic")}>
                    Epic
                    {sortColumn === "epic" && (
                      <ArrowUpDown className={`ml-1 h-4 w-4 ${sortDirection === "desc" ? "rotate-180" : ""}`} />
                    )}
                  </div>
                </TableHead>
                <TableHead className="text-right">
                  <div
                    className="flex items-center justify-end cursor-pointer"
                    onClick={() => handleSort("storyPoints")}
                  >
                    Story Points
                    {sortColumn === "storyPoints" && (
                      <ArrowUpDown className={`ml-1 h-4 w-4 ${sortDirection === "desc" ? "rotate-180" : ""}`} />
                    )}
                  </div>
                </TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedIssues.map((issue) => (
                <TableRow key={issue.id} className="hover:bg-muted/50">
                  <TableCell>
                    <Checkbox checked={issue.selected} onCheckedChange={() => toggleIssueSelection(issue.id)} />
                  </TableCell>
                  <TableCell className="font-medium">{issue.id}</TableCell>
                  <TableCell>
                    <div className="max-w-[300px] truncate font-medium">{issue.title}</div>
                    <div className="text-xs text-muted-foreground truncate">{issue.description}</div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      {renderPriorityIcon(issue.priority)}
                      <span className="text-xs capitalize">{issue.priority}</span>
                    </div>
                  </TableCell>
                  <TableCell>{renderStatusBadge(issue.status)}</TableCell>
                  <TableCell>
                    {issue.assignee ? (
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={issue.assignee.avatar} alt={issue.assignee.name} />
                          <AvatarFallback className="text-[10px]">{issue.assignee.initials}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm">{issue.assignee.name}</span>
                      </div>
                    ) : (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 px-2 text-xs"
                        onClick={() => handleAssignIssue(issue)}
                      >
                        Assign
                      </Button>
                    )}
                  </TableCell>
                  <TableCell>
                    {issue.epic ? (
                      <Badge variant="outline" className="font-normal">
                        {issue.epic}
                      </Badge>
                    ) : (
                      "-"
                    )}
                  </TableCell>
                  <TableCell className="text-right">{issue.storyPoints || "-"}</TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEditIssue(issue)}>
                        <Pencil className="h-4 w-4" />
                        <span className="sr-only">Edit</span>
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">More</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleAssignIssue(issue)}>Assign</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleChangeStatus(issue)}>Change status</DropdownMenuItem>
                          <DropdownMenuItem>Copy link</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-500" onClick={() => handleDeleteIssue(issue.id)}>
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {sortedIssues.length === 0 && (
                <TableRow>
                  <TableCell colSpan={9} className="h-24 text-center">
                    No issues found. Try adjusting your filters or search term.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </main>

      {/* Edit Issue Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Issue</DialogTitle>
            <DialogDescription>Make changes to the issue details.</DialogDescription>
          </DialogHeader>
          {editingIssue && (
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-title">Title</Label>
                <Input
                  id="edit-title"
                  value={editingIssue.title}
                  onChange={(e) => setEditingIssue({ ...editingIssue, title: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  value={editingIssue.description}
                  onChange={(e) => setEditingIssue({ ...editingIssue, description: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-priority">Priority</Label>
                  <Select
                    value={editingIssue.priority}
                    onValueChange={(value: Priority) => setEditingIssue({ ...editingIssue, priority: value })}
                  >
                    <SelectTrigger id="edit-priority">
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="highest">Highest</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="lowest">Lowest</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-status">Status</Label>
                  <Select
                    value={editingIssue.status}
                    onValueChange={(value: Status) => setEditingIssue({ ...editingIssue, status: value })}
                  >
                    <SelectTrigger id="edit-status">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todo">To Do</SelectItem>
                      <SelectItem value="inprogress">In Progress</SelectItem>
                      <SelectItem value="review">Review</SelectItem>
                      <SelectItem value="done">Done</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-epic">Epic</Label>
                  <Select
                    value={editingIssue.epic || ""}
                    onValueChange={(value) => setEditingIssue({ ...editingIssue, epic: value })}
                  >
                    <SelectTrigger id="edit-epic">
                      <SelectValue placeholder="Select epic" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">None</SelectItem>
                      {epics.map((epic, index) => (
                        <SelectItem key={index} value={epic}>
                          {epic}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="edit-story-points">Story Points</Label>
                  <Select
                    value={editingIssue.storyPoints?.toString() || ""}
                    onValueChange={(value) => setEditingIssue({ ...editingIssue, storyPoints: Number.parseInt(value) })}
                  >
                    <SelectTrigger id="edit-story-points">
                      <SelectValue placeholder="Select points" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="1">1 point</SelectItem>
                      <SelectItem value="2">2 points</SelectItem>
                      <SelectItem value="3">3 points</SelectItem>
                      <SelectItem value="5">5 points</SelectItem>
                      <SelectItem value="8">8 points</SelectItem>
                      <SelectItem value="13">13 points</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={saveEditedIssue}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Assign Issue Dialog */}
      <Dialog open={isAssignDialogOpen} onOpenChange={setIsAssignDialogOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Assign Issue</DialogTitle>
            <DialogDescription>Select a team member to assign this issue to.</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="space-y-2">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center justify-between p-2 rounded-md hover:bg-muted cursor-pointer"
                  onClick={() => saveAssignedIssue(user.id)}
                >
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback>{user.initials}</AvatarFallback>
                    </Avatar>
                    <span>{user.name}</span>
                  </div>
                  {assigningIssue?.assignee?.name === user.name && (
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      Assigned
                    </Badge>
                  )}
                </div>
              ))}
              <div
                className="flex items-center justify-between p-2 rounded-md hover:bg-muted cursor-pointer mt-4"
                onClick={() => saveAssignedIssue("")}
              >
                <div className="flex items-center gap-2">
                  <span>Unassign</span>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Change Status Dialog */}
      <Dialog open={isStatusDialogOpen} onOpenChange={setIsStatusDialogOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Change Status</DialogTitle>
            <DialogDescription>Select a new status for this issue.</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="space-y-2">
              <div
                className="flex items-center justify-between p-2 rounded-md hover:bg-muted cursor-pointer"
                onClick={() => saveStatusChange("todo")}
              >
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span>To Do</span>
                </div>
                {changingStatusIssue?.status === "todo" && (
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    Current
                  </Badge>
                )}
              </div>
              <div
                className="flex items-center justify-between p-2 rounded-md hover:bg-muted cursor-pointer"
                onClick={() => saveStatusChange("inprogress")}
              >
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  <span>In Progress</span>
                </div>
                {changingStatusIssue?.status === "inprogress" && (
                  <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                    Current
                  </Badge>
                )}
              </div>
              <div
                className="flex items-center justify-between p-2 rounded-md hover:bg-muted cursor-pointer"
                onClick={() => saveStatusChange("review")}
              >
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                  <span>Review</span>
                </div>
                {changingStatusIssue?.status === "review" && (
                  <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                    Current
                  </Badge>
                )}
              </div>
              <div
                className="flex items-center justify-between p-2 rounded-md hover:bg-muted cursor-pointer"
                onClick={() => saveStatusChange("done")}
              >
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span>Done</span>
                </div>
                {changingStatusIssue?.status === "done" && (
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    Current
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Sprint Dialog */}
      <Dialog open={isSprintDialogOpen} onOpenChange={setIsSprintDialogOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Create Sprint</DialogTitle>
            <DialogDescription>Enter a name for the new sprint.</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="sprint-name">Sprint Name</Label>
                <Input
                  id="sprint-name"
                  value={newSprintName}
                  onChange={(e) => setNewSprintName(e.target.value)}
                  placeholder="e.g. Sprint 3"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsSprintDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateSprint}>Create Sprint</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Move to Sprint Dialog */}
      <Dialog open={isMoveToSprintDialogOpen} onOpenChange={setIsMoveToSprintDialogOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Move to Sprint</DialogTitle>
            <DialogDescription>Select a sprint to move {selectedIssuesCount} selected issues to.</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="select-sprint">Sprint</Label>
                <Select value={selectedSprint} onValueChange={setSelectedSprint}>
                  <SelectTrigger id="select-sprint">
                    <SelectValue placeholder="Select a sprint" />
                  </SelectTrigger>
                  <SelectContent>
                    {sprints.map((sprint) => (
                      <SelectItem key={sprint.id} value={sprint.id || ""}>
                        {sprint.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsMoveToSprintDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleMoveToSprint} disabled={!selectedSprint}>
              Move to Sprint
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

