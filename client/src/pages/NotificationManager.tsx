import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { APP_TITLE } from "@/const";
import { trpc } from "@/lib/trpc";
import { Link, useLocation } from "wouter";
import { DollarSign, Plus, Edit, Trash2, Bell, Info, AlertTriangle, CheckCircle, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";

export default function NotificationManager() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingNotification, setEditingNotification] = useState<any>(null);
  const [formData, setFormData] = useState({
    title: "",
    message: "",
    type: "info" as "info" | "warning" | "success" | "error",
    link: "",
    linkText: "",
    active: true,
    dismissible: true,
    startDate: "",
    endDate: ""
  });

  const utils = trpc.useUtils();
  const { data: notifications, isLoading } = trpc.notifications.getAll.useQuery(undefined, {
    enabled: user?.role === 'admin'
  });

  const createMutation = trpc.notifications.create.useMutation({
    onSuccess: () => {
      utils.notifications.getAll.invalidate();
      utils.notifications.getActive.invalidate();
      setIsCreateOpen(false);
      resetForm();
      toast.success("Notification created successfully!");
    },
    onError: (error) => {
      toast.error("Failed to create notification: " + error.message);
    }
  });

  const updateMutation = trpc.notifications.update.useMutation({
    onSuccess: () => {
      utils.notifications.getAll.invalidate();
      utils.notifications.getActive.invalidate();
      setEditingNotification(null);
      resetForm();
      toast.success("Notification updated successfully!");
    },
    onError: (error) => {
      toast.error("Failed to update notification: " + error.message);
    }
  });

  const deleteMutation = trpc.notifications.delete.useMutation({
    onSuccess: () => {
      utils.notifications.getAll.invalidate();
      utils.notifications.getActive.invalidate();
      toast.success("Notification deleted successfully!");
    },
    onError: (error) => {
      toast.error("Failed to delete notification: " + error.message);
    }
  });

  const resetForm = () => {
    setFormData({
      title: "",
      message: "",
      type: "info",
      link: "",
      linkText: "",
      active: true,
      dismissible: true,
      startDate: "",
      endDate: ""
    });
  };

  const handleCreate = () => {
    setIsCreateOpen(true);
    resetForm();
  };

  const handleEdit = (notification: any) => {
    setEditingNotification(notification);
    setFormData({
      title: notification.title,
      message: notification.message,
      type: notification.type,
      link: notification.link || "",
      linkText: notification.linkText || "",
      active: notification.active,
      dismissible: notification.dismissible,
      startDate: notification.startDate ? format(new Date(notification.startDate), "yyyy-MM-dd'T'HH:mm") : "",
      endDate: notification.endDate ? format(new Date(notification.endDate), "yyyy-MM-dd'T'HH:mm") : ""
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const data: any = {
      title: formData.title,
      message: formData.message,
      type: formData.type,
      link: formData.link || undefined,
      linkText: formData.linkText || undefined,
      active: formData.active,
      dismissible: formData.dismissible,
      startDate: formData.startDate ? new Date(formData.startDate) : undefined,
      endDate: formData.endDate ? new Date(formData.endDate) : undefined,
    };

    if (editingNotification) {
      updateMutation.mutate({ id: editingNotification.id, ...data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this notification?")) {
      deleteMutation.mutate({ id });
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "info": return <Info className="h-5 w-5 text-blue-500" />;
      case "warning": return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case "success": return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "error": return <AlertCircle className="h-5 w-5 text-red-500" />;
      default: return <Info className="h-5 w-5 text-blue-500" />;
    }
  };

  if (!isAuthenticated) {
    setLocation("/");
    return null;
  }

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card>
          <CardHeader>
            <CardTitle>Access Denied</CardTitle>
            <CardDescription>You don't have permission to access this page.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/">
              <Button>Return Home</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-primary flex items-center gap-2">
              <DollarSign className="h-7 w-7" />
              {APP_TITLE}
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/dashboard" className="text-foreground/80 hover:text-foreground transition-colors">Blog</Link>
              <Link href="/notifications" className="text-foreground font-medium">Notifications</Link>
              <span className="text-sm text-muted-foreground">Admin: {user.name}</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Notification Management</h1>
              <p className="text-muted-foreground">Create and manage site-wide notifications</p>
            </div>
            <Button onClick={handleCreate} className="gap-2">
              <Plus className="h-4 w-4" />
              New Notification
            </Button>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading notifications...</p>
            </div>
          ) : notifications && notifications.length > 0 ? (
            <div className="grid gap-4">
              {notifications.map((notification) => (
                <Card key={notification.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1 flex items-start gap-3">
                        {getIcon(notification.type)}
                        <div className="flex-1">
                          <CardTitle className="flex items-center gap-3">
                            {notification.title}
                            {notification.active ? (
                              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Active</span>
                            ) : (
                              <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">Inactive</span>
                            )}
                            {!notification.dismissible && (
                              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Persistent</span>
                            )}
                          </CardTitle>
                          <CardDescription className="mt-2">
                            {notification.message}
                          </CardDescription>
                          {(notification.startDate || notification.endDate) && (
                            <div className="text-xs text-muted-foreground mt-2">
                              {notification.startDate && (
                                <span>Start: {format(new Date(notification.startDate), 'MMM d, yyyy h:mm a')}</span>
                              )}
                              {notification.startDate && notification.endDate && <span className="mx-2">•</span>}
                              {notification.endDate && (
                                <span>End: {format(new Date(notification.endDate), 'MMM d, yyyy h:mm a')}</span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" onClick={() => handleEdit(notification)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDelete(notification.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground mb-4">No notifications yet</p>
                <Button onClick={handleCreate}>Create Your First Notification</Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Create/Edit Dialog */}
      <Dialog open={isCreateOpen || !!editingNotification} onOpenChange={(open) => {
        if (!open) {
          setIsCreateOpen(false);
          setEditingNotification(null);
          resetForm();
        }
      }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingNotification ? 'Edit Notification' : 'Create New Notification'}</DialogTitle>
            <DialogDescription>
              {editingNotification ? 'Update notification details' : 'Create a new site-wide notification'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                required
                placeholder="Enter notification title"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message *</Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                required
                rows={3}
                placeholder="Enter notification message"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Select value={formData.type} onValueChange={(value: any) => setFormData(prev => ({ ...prev, type: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="info">Info</SelectItem>
                  <SelectItem value="success">Success</SelectItem>
                  <SelectItem value="warning">Warning</SelectItem>
                  <SelectItem value="error">Error</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="link">Link URL (optional)</Label>
                <Input
                  id="link"
                  value={formData.link}
                  onChange={(e) => setFormData(prev => ({ ...prev, link: e.target.value }))}
                  placeholder="https://example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="linkText">Link Text (optional)</Label>
                <Input
                  id="linkText"
                  value={formData.linkText}
                  onChange={(e) => setFormData(prev => ({ ...prev, linkText: e.target.value }))}
                  placeholder="Learn more"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Start Date (optional)</Label>
                <Input
                  id="startDate"
                  type="datetime-local"
                  value={formData.startDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endDate">End Date (optional)</Label>
                <Input
                  id="endDate"
                  type="datetime-local"
                  value={formData.endDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="active"
                checked={formData.active}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, active: checked }))}
              />
              <Label htmlFor="active">Active</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="dismissible"
                checked={formData.dismissible}
                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, dismissible: checked }))}
              />
              <Label htmlFor="dismissible">Dismissible (users can close)</Label>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => {
                setIsCreateOpen(false);
                setEditingNotification(null);
                resetForm();
              }}>
                Cancel
              </Button>
              <Button type="submit" disabled={createMutation.isPending || updateMutation.isPending}>
                {createMutation.isPending || updateMutation.isPending ? 'Saving...' : editingNotification ? 'Update' : 'Create'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

