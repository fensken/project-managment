"use client";

import type React from "react";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ArrowDown,
  ArrowUp,
  Filter,
  Layers,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Moon,
  Sun,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useTheme } from "next-themes";

// Define issue types
type Priority = "highest" | "high" | "medium" | "low" | "lowest";
type Status = "todo" | "inprogress" | "review" | "done" | string;

interface Issue {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  assignee?: {
    name: string;
    avatar?: string;
    initials: string;
    id?: string;
  };
}

interface Column {
  id: string;
  name: string;
  status: Status;
  color: string;
}

export default function BoardsPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();

  // Sample users data
  const users = [
    { id: "1", name: "Alex Johnson", initials: "AJ" },
    { id: "2", name: "Sarah Miller", initials: "SM" },
    { id: "3", name: "David Chen", initials: "DC" },
    { id: "4", name: "Emily Wilson", initials: "EW" },
    { id: "5", name: "James Taylor", initials: "JT" },
  ];

  // Board columns
  const [columns, setColumns] = useState<Column[]>([
    { id: "todo", name: "To Do", status: "todo", color: "bg-blue-500" },
    {
      id: "inprogress",
      name: "In Progress",
      status: "inprogress",
      color: "bg-amber-500",
    },
    { id: "review", name: "Review", status: "review", color: "bg-purple-500" },
    { id: "done", name: "Done", status: "done", color: "bg-green-500" },
  ]);

  // Sample data
  const [issues, setIssues] = useState<Issue[]>([
    {
      id: "WEB-1234",
      title: "Implement login page design",
      description:
        "Create the UI for the new login page based on the design mockups",
      priority: "high",
      status: "todo",
      assignee: {
        id: "1",
        name: "Alex Johnson",
        initials: "AJ",
      },
    },
    {
      id: "WEB-124",
      title: "Fix responsive layout issues",
      description: "Address the layout problems on mobile devices",
      priority: "highest",
      status: "inprogress",
      assignee: {
        id: "2",
        name: "Sarah Miller",
        initials: "SM",
      },
    },
    {
      id: "WEB-125",
      title: "Optimize image loading",
      description: "Implement lazy loading for images to improve performance",
      priority: "medium",
      status: "inprogress",
      assignee: {
        id: "3",
        name: "David Chen",
        initials: "DC",
      },
    },
    {
      id: "WEB-126",
      title: "Add form validation",
      description: "Implement client-side validation for all forms",
      priority: "medium",
      status: "review",
      assignee: {
        id: "4",
        name: "Emily Wilson",
        initials: "EW",
      },
    },
    {
      id: "WEB-127",
      title: "Update API documentation",
      description: "Update the API docs with the new endpoints",
      priority: "low",
      status: "done",
      assignee: {
        id: "5",
        name: "James Taylor",
        initials: "JT",
      },
    },
    {
      id: "WEB-128",
      title: "Fix search functionality",
      description: "Address the issues with the search feature",
      priority: "high",
      status: "todo",
      assignee: {
        id: "1",
        name: "Alex Johnson",
        initials: "AJ",
      },
    },
    {
      id: "WEB-129",
      title: "Implement dark mode",
      description: "Add dark mode support to the application",
      priority: "low",
      status: "todo",
    },
    {
      id: "WEB-130",
      title: "Refactor authentication logic",
      description: "Clean up and optimize the authentication code",
      priority: "medium",
      status: "review",
      assignee: {
        id: "2",
        name: "Sarah Miller",
        initials: "SM",
      },
    },
    {
      id: "WEB-131",
      title: "Fix broken links",
      description: "Address all 404 errors from broken links",
      priority: "high",
      status: "done",
      assignee: {
        id: "3",
        name: "David Chen",
        initials: "DC",
      },
    },
  ]);

  // State for search
  const [searchTerm, setSearchTerm] = useState("");

  // State for filtering
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [assigneeFilter, setAssigneeFilter] = useState<string>("all");

  // State for editing
  const [editingIssue, setEditingIssue] = useState<Issue | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  // State for assigning
  const [assigningIssue, setAssigningIssue] = useState<Issue | null>(null);
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false);

  // State for adding column
  const [isAddColumnDialogOpen, setIsAddColumnDialogOpen] = useState(false);
  const [newColumn, setNewColumn] = useState({
    name: "",
    color: "bg-gray-500",
  });

  // Filter issues
  const filteredIssues = issues.filter((issue) => {
    // Filter by search term
    if (
      searchTerm &&
      !issue.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !issue.id.toLowerCase().includes(searchTerm.toLowerCase())
    ) {
      return false;
    }

    // Filter by priority
    if (priorityFilter !== "all" && issue.priority !== priorityFilter) {
      return false;
    }

    // Filter by assignee
    if (assigneeFilter !== "all") {
      if (assigneeFilter === "unassigned" && issue.assignee) {
        return false;
      } else if (
        assigneeFilter !== "unassigned" &&
        (!issue.assignee || issue.assignee.id !== assigneeFilter)
      ) {
        return false;
      }
    }

    return true;
  });

  // Get issues by status
  const getIssuesByStatus = (status: Status) => {
    return filteredIssues.filter((issue) => issue.status === status);
  };

  // Function to render priority icon
  const renderPriorityIcon = (priority: Priority) => {
    switch (priority) {
      case "highest":
        return <ArrowUp className="h-4 w-4 text-red-500" />;
      case "high":
        return <ArrowUp className="h-4 w-4 text-orange-500" />;
      case "medium":
        return <ArrowDown className="h-4 w-4 text-yellow-500" />;
      case "low":
        return <ArrowDown className="h-4 w-4 text-blue-500" />;
      case "lowest":
        return <ArrowDown className="h-4 w-4 text-green-500" />;
    }
  };

  // Drag and drop functionality
  const [draggedIssue, setDraggedIssue] = useState<Issue | null>(null);

  const handleDragStart = (issue: Issue) => {
    setDraggedIssue(issue);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetStatus: Status) => {
    e.preventDefault();
    if (draggedIssue) {
      // Update the issue status
      const updatedIssues = issues.map((issue) => {
        if (issue.id === draggedIssue.id) {
          return { ...issue, status: targetStatus };
        }
        return issue;
      });
      setIssues(updatedIssues);
      setDraggedIssue(null);

      toast({
        title: "Issue moved",
        description: `Issue moved to ${
          columns.find((col) => col.status === targetStatus)?.name
        }`,
      });
    }
  };

  // Function to add a new issue to a specific column
  const addIssueToColumn = (status: Status) => {
    const newId = `WEB-${Math.floor(Math.random() * 900) + 100}`;
    const newIssue: Issue = {
      id: newId,
      title: `New Issue ${newId}`,
      description: "Click to edit this issue",
      priority: "medium",
      status: status,
    };
    setIssues([...issues, newIssue]);

    // Open edit dialog for the new issue
    setEditingIssue(newIssue);
    setIsEditDialogOpen(true);
  };

  // Function to delete an issue
  const deleteIssue = (issueId: string) => {
    setIssues(issues.filter((issue) => issue.id !== issueId));

    toast({
      title: "Issue deleted",
      description: "The issue has been deleted successfully",
    });
  };

  // Function to edit an issue
  const handleEditIssue = (issue: Issue) => {
    setEditingIssue({ ...issue });
    setIsEditDialogOpen(true);
  };

  // Save edited issue
  const saveEditedIssue = () => {
    if (editingIssue) {
      setIssues(
        issues.map((issue) =>
          issue.id === editingIssue.id ? editingIssue : issue
        )
      );
      setIsEditDialogOpen(false);
      setEditingIssue(null);

      toast({
        title: "Issue updated",
        description: "The issue has been updated successfully",
      });
    }
  };

  // Function to assign an issue
  const handleAssignIssue = (issue: Issue) => {
    setAssigningIssue({ ...issue });
    setIsAssignDialogOpen(true);
  };

  // Save assigned issue
  const saveAssignedIssue = (userId: string) => {
    if (assigningIssue) {
      const user = users.find((u) => u.id === userId);

      setIssues(
        issues.map((issue) =>
          issue.id === assigningIssue.id
            ? {
                ...issue,
                assignee: user
                  ? {
                      id: user.id,
                      name: user.name,
                      initials: user.initials,
                      avatar: undefined,
                    }
                  : undefined,
              }
            : issue
        )
      );

      setIsAssignDialogOpen(false);
      setAssigningIssue(null);

      toast({
        title: "Issue assigned",
        description: user
          ? `Issue assigned to ${user.name}`
          : "Issue unassigned",
      });
    }
  };

  // Function to add a new column
  const handleAddColumn = () => {
    if (newColumn.name) {
      const columnId = newColumn.name.toLowerCase().replace(/\s+/g, "-");
      const newColumnObj: Column = {
        id: columnId,
        name: newColumn.name,
        status: columnId,
        color: newColumn.color,
      };

      setColumns([...columns, newColumnObj]);
      setNewColumn({ name: "", color: "bg-gray-500" });
      setIsAddColumnDialogOpen(false);

      toast({
        title: "Column added",
        description: `Column "${newColumn.name}" has been added successfully`,
      });
    }
  };

  // Function to handle create issue button
  const handleCreateIssue = () => {
    router.push("/create-issue");
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Layers className="h-6 w-6" />
          <span>ProjectHub</span>
        </Link>
        <nav className="hidden flex-1 items-center gap-6 text-sm md:flex">
          <Link
            href="/projects"
            className="font-medium transition-colors hover:text-primary"
          >
            Projects
          </Link>
          <Link href="/boards" className="font-medium text-primary">
            Boards
          </Link>
          <Link
            href="/backlog"
            className="font-medium transition-colors hover:text-primary"
          >
            Backlog
          </Link>
          <Link
            href="/reports"
            className="font-medium transition-colors hover:text-primary"
          >
            Reports
          </Link>
          <Link
            href="/drawing"
            className="font-medium transition-colors hover:text-primary"
          >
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
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
            <span className="sr-only">Toggle theme</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="hidden md:flex"
            onClick={() => setIsAddColumnDialogOpen(true)}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Column
          </Button>
          <Button
            size="sm"
            className="hidden md:flex"
            onClick={handleCreateIssue}
          >
            <Plus className="mr-2 h-4 w-4" />
            Create Issue
          </Button>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6 overflow-hidden">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Website Redesign Board</h1>
            <p className="text-sm text-muted-foreground">
              View and manage your project issues
            </p>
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

        <div className="flex items-center gap-2 mb-6">
          <Select
            defaultValue="all"
            onValueChange={(value) => setPriorityFilter(value)}
          >
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priorities</SelectItem>
              <SelectItem value="highest">Highest</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="lowest">Lowest</SelectItem>
            </SelectContent>
          </Select>

          <Select
            defaultValue="all"
            onValueChange={(value) => setAssigneeFilter(value)}
          >
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Assignee" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Assignees</SelectItem>
              <SelectItem value="unassigned">Unassigned</SelectItem>
              {users.map((user) => (
                <SelectItem key={user.id} value={user.id}>
                  {user.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Board container with horizontal scroll */}
        <div className="w-full overflow-x-auto" style={{ maxWidth: "100%" }}>
          <div
            className="flex pb-4 space-x-4 min-h-[calc(100vh-250px)]"
            style={{ minWidth: "max-content" }}
          >
            {columns.map((column) => (
              <div
                key={column.id}
                className="flex-shrink-0 w-[280px] space-y-4"
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, column.status)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-2 h-2 rounded-full ${column.color}`}
                    ></div>
                    <h2 className="font-medium">{column.name}</h2>
                    <Badge variant="outline">
                      {getIssuesByStatus(column.status).length}
                    </Badge>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => addIssueToColumn(column.status)}
                  >
                    <Plus className="h-4 w-4" />
                    <span className="sr-only">Add issue</span>
                  </Button>
                </div>

                {getIssuesByStatus(column.status).map((issue) => (
                  <Card
                    key={issue.id}
                    className="cursor-move hover:border-primary/50"
                    draggable
                    onDragStart={() => handleDragStart(issue)}
                  >
                    <CardHeader className="p-3 pb-0">
                      <div className="flex items-center justify-between">
                        <Badge
                          variant="outline"
                          className="text-xs font-normal"
                        >
                          {issue.id}
                        </Badge>
                        <div className="flex items-center">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleEditIssue(issue)}
                          >
                            <Pencil className="h-4 w-4" />
                            <span className="sr-only">Edit</span>
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                              >
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">More</span>
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem
                                onClick={() => handleAssignIssue(issue)}
                              >
                                Assign
                              </DropdownMenuItem>
                              <DropdownMenuItem>Copy link</DropdownMenuItem>
                              <DropdownMenuItem
                                className="text-red-500"
                                onClick={() => deleteIssue(issue.id)}
                              >
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-3">
                      <div className="space-y-2">
                        <CardTitle className="text-sm">{issue.title}</CardTitle>
                        <CardDescription className="text-xs line-clamp-2">
                          {issue.description}
                        </CardDescription>
                        <div className="flex items-center justify-between pt-2">
                          <div className="flex items-center gap-1">
                            {renderPriorityIcon(issue.priority)}
                            <span className="text-xs">
                              {issue.priority.charAt(0).toUpperCase() +
                                issue.priority.slice(1)}
                            </span>
                          </div>
                          {issue.assignee ? (
                            <Avatar className="h-6 w-6">
                              <AvatarImage
                                src={issue.assignee.avatar}
                                alt={issue.assignee.name}
                              />
                              <AvatarFallback className="text-[10px]">
                                {issue.assignee.initials}
                              </AvatarFallback>
                            </Avatar>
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
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {getIssuesByStatus(column.status).length === 0 && (
                  <div className="border border-dashed rounded-md p-4 text-center text-muted-foreground text-sm">
                    No issues in this column
                  </div>
                )}
              </div>
            ))}

            <div className="flex-shrink-0 w-[280px] flex items-start justify-center">
              <Button
                variant="outline"
                className="border-dashed h-[80px] w-full"
                onClick={() => setIsAddColumnDialogOpen(true)}
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Column
              </Button>
            </div>
          </div>
        </div>
      </main>

      {/* Edit Issue Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Issue</DialogTitle>
            <DialogDescription>
              Make changes to the issue details.
            </DialogDescription>
          </DialogHeader>
          {editingIssue && (
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-title">Title</Label>
                <Input
                  id="edit-title"
                  value={editingIssue.title}
                  onChange={(e) =>
                    setEditingIssue({ ...editingIssue, title: e.target.value })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  value={editingIssue.description}
                  onChange={(e) =>
                    setEditingIssue({
                      ...editingIssue,
                      description: e.target.value,
                    })
                  }
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-priority">Priority</Label>
                  <Select
                    value={editingIssue.priority}
                    onValueChange={(value: Priority) =>
                      setEditingIssue({ ...editingIssue, priority: value })
                    }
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
                    onValueChange={(value) =>
                      setEditingIssue({ ...editingIssue, status: value })
                    }
                  >
                    <SelectTrigger id="edit-status">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      {columns.map((column) => (
                        <SelectItem key={column.id} value={column.status}>
                          {column.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsEditDialogOpen(false)}
            >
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
            <DialogDescription>
              Select a team member to assign this issue to.
            </DialogDescription>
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
                      <AvatarFallback>{user.initials}</AvatarFallback>
                    </Avatar>
                    <span>{user.name}</span>
                  </div>
                  {assigningIssue?.assignee?.name === user.name && (
                    <Badge
                      variant="outline"
                      className="bg-green-50 text-green-700 border-green-200"
                    >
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

      {/* Add Column Dialog */}
      <Dialog
        open={isAddColumnDialogOpen}
        onOpenChange={setIsAddColumnDialogOpen}
      >
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Add Column</DialogTitle>
            <DialogDescription>
              Create a new column for your board.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="column-name">Column Name</Label>
                <Input
                  id="column-name"
                  value={newColumn.name}
                  onChange={(e) =>
                    setNewColumn({ ...newColumn, name: e.target.value })
                  }
                  placeholder="e.g. Testing"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="column-color">Column Color</Label>
                <Select
                  value={newColumn.color}
                  onValueChange={(value) =>
                    setNewColumn({ ...newColumn, color: value })
                  }
                >
                  <SelectTrigger id="column-color">
                    <SelectValue placeholder="Select color" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bg-blue-500">Blue</SelectItem>
                    <SelectItem value="bg-green-500">Green</SelectItem>
                    <SelectItem value="bg-red-500">Red</SelectItem>
                    <SelectItem value="bg-yellow-500">Yellow</SelectItem>
                    <SelectItem value="bg-purple-500">Purple</SelectItem>
                    <SelectItem value="bg-pink-500">Pink</SelectItem>
                    <SelectItem value="bg-indigo-500">Indigo</SelectItem>
                    <SelectItem value="bg-gray-500">Gray</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsAddColumnDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleAddColumn}>Add Column</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
