"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Layers, Paperclip, Plus, X, Sun, Moon } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useToast } from "@/hooks/use-toast"
import { useTheme } from "next-themes"

export default function CreateIssuePage() {
  const router = useRouter()
  const { toast } = useToast()
  const { theme, setTheme } = useTheme()

  const [issueData, setIssueData] = useState({
    title: "",
    description: "",
    type: "story",
    priority: "medium",
    assignee: "",
    epic: "",
    storyPoints: "",
  })

  const [attachments, setAttachments] = useState([{ id: 1, name: "screenshot.png", size: "1.2 MB" }])

  const removeAttachment = (id) => {
    setAttachments(attachments.filter((attachment) => attachment.id !== id))
  }

  const handleInputChange = (field, value) => {
    setIssueData({
      ...issueData,
      [field]: value,
    })
  }

  const handleCreateIssue = () => {
    // Validate required fields
    if (!issueData.title) {
      toast({
        title: "Error",
        description: "Please enter a summary for the issue",
        variant: "destructive",
      })
      return
    }

    // In a real app, we would save the issue to the database
    // For now, we'll just show a success message and redirect
    toast({
      title: "Success",
      description: "Issue created successfully",
    })

    // Redirect to the board page after a short delay
    setTimeout(() => {
      router.push("/boards")
    }, 1500)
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
        <div className="mx-auto max-w-2xl">
          <div className="flex items-center mb-6">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/boards">
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back</span>
              </Link>
            </Button>
            <h1 className="text-2xl font-bold ml-2">Create Issue</h1>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Issue Details</CardTitle>
              <CardDescription>Create a new issue for the Website Redesign project</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-4 gap-4">
                <div className="col-span-3">
                  <Label htmlFor="title">Summary</Label>
                  <Input
                    id="title"
                    placeholder="Enter issue summary"
                    className="mt-1"
                    value={issueData.title}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="issue-type">Issue Type</Label>
                  <Select defaultValue={issueData.type} onValueChange={(value) => handleInputChange("type", value)}>
                    <SelectTrigger id="issue-type" className="mt-1">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="story">Story</SelectItem>
                      <SelectItem value="task">Task</SelectItem>
                      <SelectItem value="bug">Bug</SelectItem>
                      <SelectItem value="epic">Epic</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the issue in detail..."
                  className="mt-1 min-h-[150px]"
                  value={issueData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="priority">Priority</Label>
                  <Select
                    defaultValue={issueData.priority}
                    onValueChange={(value) => handleInputChange("priority", value)}
                  >
                    <SelectTrigger id="priority" className="mt-1">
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
                <div>
                  <Label htmlFor="assignee">Assignee</Label>
                  <Select onValueChange={(value) => handleInputChange("assignee", value)}>
                    <SelectTrigger id="assignee" className="mt-1">
                      <SelectValue placeholder="Unassigned" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="alex">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback>AJ</AvatarFallback>
                          </Avatar>
                          <span>Alex Johnson</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="sarah">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback>SM</AvatarFallback>
                          </Avatar>
                          <span>Sarah Miller</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="david">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback>DC</AvatarFallback>
                          </Avatar>
                          <span>David Chen</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="epic">Epic</Label>
                  <Select onValueChange={(value) => handleInputChange("epic", value)}>
                    <SelectTrigger id="epic" className="mt-1">
                      <SelectValue placeholder="Select epic" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ui">UI Improvements</SelectItem>
                      <SelectItem value="auth">User Authentication</SelectItem>
                      <SelectItem value="perf">Performance</SelectItem>
                      <SelectItem value="ux">User Experience</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="story-points">Story Points</Label>
                  <Select onValueChange={(value) => handleInputChange("storyPoints", value)}>
                    <SelectTrigger id="story-points" className="mt-1">
                      <SelectValue placeholder="Select points" />
                    </SelectTrigger>
                    <SelectContent>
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

              <div>
                <Label>Attachments</Label>
                <div className="mt-2 space-y-2">
                  {attachments.map((attachment) => (
                    <div key={attachment.id} className="flex items-center justify-between rounded-md border p-2">
                      <div className="flex items-center gap-2">
                        <Paperclip className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{attachment.name}</span>
                        <span className="text-xs text-muted-foreground">({attachment.size})</span>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => removeAttachment(attachment.id)}
                      >
                        <X className="h-4 w-4" />
                        <span className="sr-only">Remove</span>
                      </Button>
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    className="w-full mt-2"
                    onClick={() => {
                      const newId = attachments.length + 1
                      setAttachments([
                        ...attachments,
                        {
                          id: newId,
                          name: `attachment-${newId}.jpg`,
                          size: "0.8 MB",
                        },
                      ])
                    }}
                  >
                    <Paperclip className="mr-2 h-4 w-4" />
                    Attach Files
                  </Button>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button variant="outline" onClick={() => router.push("/boards")}>
                Cancel
              </Button>
              <Button onClick={handleCreateIssue}>Create Issue</Button>
            </CardFooter>
          </Card>
        </div>
      </main>
    </div>
  )
}

