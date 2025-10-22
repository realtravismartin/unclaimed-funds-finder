import { useState, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { X, Info, AlertTriangle, CheckCircle, AlertCircle, ExternalLink } from "lucide-react";
import { Button } from "./ui/button";

export function NotificationBanner() {
  const { data: notifications } = trpc.notifications.getActive.useQuery();
  const [dismissedIds, setDismissedIds] = useState<number[]>([]);

  // Load dismissed notifications from localStorage
  useEffect(() => {
    const dismissed = localStorage.getItem("dismissedNotifications");
    if (dismissed) {
      try {
        setDismissedIds(JSON.parse(dismissed));
      } catch (e) {
        console.error("Failed to parse dismissed notifications", e);
      }
    }
  }, []);

  const handleDismiss = (id: number) => {
    const newDismissed = [...dismissedIds, id];
    setDismissedIds(newDismissed);
    localStorage.setItem("dismissedNotifications", JSON.stringify(newDismissed));
  };

  const activeNotifications = notifications?.filter(
    (notification) => !dismissedIds.includes(notification.id)
  );

  if (!activeNotifications || activeNotifications.length === 0) {
    return null;
  }

  const getIcon = (type: string) => {
    switch (type) {
      case "info":
        return <Info className="h-5 w-5" />;
      case "warning":
        return <AlertTriangle className="h-5 w-5" />;
      case "success":
        return <CheckCircle className="h-5 w-5" />;
      case "error":
        return <AlertCircle className="h-5 w-5" />;
      default:
        return <Info className="h-5 w-5" />;
    }
  };

  const getStyles = (type: string) => {
    switch (type) {
      case "info":
        return "bg-blue-50 border-blue-200 text-blue-900";
      case "warning":
        return "bg-yellow-50 border-yellow-200 text-yellow-900";
      case "success":
        return "bg-green-50 border-green-200 text-green-900";
      case "error":
        return "bg-red-50 border-red-200 text-red-900";
      default:
        return "bg-blue-50 border-blue-200 text-blue-900";
    }
  };

  return (
    <div className="space-y-2">
      {activeNotifications.map((notification) => (
        <div
          key={notification.id}
          className={`border-b ${getStyles(notification.type)} px-4 py-3`}
        >
          <div className="container mx-auto">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">
                {getIcon(notification.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm mb-1">
                      {notification.title}
                    </h3>
                    <p className="text-sm opacity-90">
                      {notification.message}
                    </p>
                    {notification.link && (
                      <a
                        href={notification.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium mt-2 hover:underline"
                      >
                        {notification.linkText || "Learn more"}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                  {notification.dismissible && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDismiss(notification.id)}
                      className="flex-shrink-0 h-6 w-6 p-0 hover:bg-black/10"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

