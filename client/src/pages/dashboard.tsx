import React from "react";
import { 
  TrendingUp, 
  TrendingDown, 
  ArrowRight, 
  AlertCircle, 
  Package, 
  ArrowRightLeft, 
  ClipboardCheck,
  MoreHorizontal,
  X,
  Truck,
  Plus,
  Printer,
  FileText,
  Users
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import { metrics, recentActivity, alerts } from "@/lib/mock-data";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Dashboard() {
  const { toast } = useToast();

  const handleAction = (actionName: string) => {
    toast({
      title: "Quick Action",
      description: `Navigating to ${actionName}... (Demo)`,
    });
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Welcome back, John Smith</h1>
          <p className="text-muted-foreground">Here's what's happening in your warehouse today.</p>
        </div>
        <div className="flex items-center gap-2 bg-muted/50 p-1 rounded-lg border">
          <Button variant="secondary" size="sm" className="bg-background shadow-sm">Today</Button>
          <Button variant="ghost" size="sm">Last 7 Days</Button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <Card key={metric.id} className="hover:shadow-md transition-shadow cursor-pointer group relative overflow-hidden border-l-4 border-l-transparent hover:border-l-primary">
            <CardContent className="p-6">
              <div className="flex items-center justify-between space-y-0 pb-2">
                <p className="text-sm font-medium text-muted-foreground">
                  {metric.label}
                </p>
                <div className={`p-2 rounded-full bg-muted group-hover:bg-primary/10 transition-colors ${metric.color}`}>
                  <metric.icon className="h-4 w-4" />
                </div>
              </div>
              <div className="flex items-baseline justify-between pt-2">
                <div className="text-2xl font-bold font-mono-numbers tracking-tight">{metric.value}</div>
              </div>
              <div className="flex items-center pt-1">
                {metric.trendUp ? (
                  <TrendingUp className="mr-1 h-3 w-3 text-emerald-500" />
                ) : (
                  <TrendingDown className="mr-1 h-3 w-3 text-red-500" />
                )}
                <span className={`text-xs ${metric.trendUp ? 'text-emerald-600' : 'text-red-600'}`}>
                  {metric.trend}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Two Column Layout for Middle Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Activity Feed */}
        <Card className="lg:col-span-2 flex flex-col h-full">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest movements and updates</CardDescription>
            </div>
            <Button variant="outline" size="sm" className="gap-1">
              View All <ArrowRight className="h-3 w-3" />
            </Button>
          </CardHeader>
          <CardContent className="p-0 flex-1">
            <ScrollArea className="h-[350px]">
              <div className="flex flex-col divide-y">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-4 p-4 hover:bg-muted/30 transition-colors">
                    <div className={`mt-1 p-2 rounded-full bg-muted ${activity.color} bg-opacity-10`}>
                      <activity.icon className={`h-4 w-4 ${activity.color}`} />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium leading-none">{activity.title}</p>
                        <span className="text-xs text-muted-foreground">{activity.time}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{activity.detail}</p>
                      <div className="flex items-center gap-2 pt-1">
                        <Avatar className="h-4 w-4">
                          <AvatarFallback className="text-[9px]">JS</AvatarFallback>
                        </Avatar>
                        <span className="text-[10px] text-muted-foreground">{activity.user}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Quick Actions & Alerts Column */}
        <div className="space-y-6">
          
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              {[
                { icon: Truck, label: "Receive", color: "text-blue-600" },
                { icon: ArrowRightLeft, label: "Transfer", color: "text-indigo-600" },
                { icon: ClipboardCheck, label: "Audit", color: "text-emerald-600" },
                { icon: Plus, label: "Add Product", color: "text-orange-600" },
                { icon: Package, label: "Adjust Stock", color: "text-purple-600" },
                { icon: Printer, label: "Print Labels", color: "text-slate-600" },
                { icon: FileText, label: "Reports", color: "text-pink-600" },
                { icon: Users, label: "Suppliers", color: "text-cyan-600" },
              ].map((action) => (
                <Button
                  key={action.label}
                  variant="outline"
                  className="h-20 flex flex-col gap-2 hover:bg-accent/50 hover:border-primary/30 transition-all"
                  onClick={() => handleAction(action.label)}
                >
                  <action.icon className={`h-5 w-5 ${action.color}`} />
                  <span className="text-xs font-medium">{action.label}</span>
                </Button>
              ))}
            </CardContent>
          </Card>

          {/* Alerts Panel */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base">Alerts</CardTitle>
              <Badge variant="destructive" className="rounded-full px-2">4</Badge>
            </CardHeader>
            <CardContent className="space-y-3 pt-2">
              {alerts.map((alert) => (
                <div key={alert.id} className="flex items-start gap-3 p-3 rounded-md border bg-card shadow-sm relative group">
                  <div className={`mt-0.5 h-2 w-2 rounded-full shrink-0 ${
                    alert.type === 'critical' ? 'bg-red-500' : 
                    alert.type === 'warning' ? 'bg-orange-500' : 'bg-blue-500'
                  }`} />
                  <div className="flex-1">
                    <p className="text-xs font-medium leading-snug mb-1">{alert.message}</p>
                    <button 
                      onClick={() => handleAction(alert.action)}
                      className="text-[10px] font-semibold text-primary hover:underline"
                    >
                      {alert.action}
                    </button>
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity absolute top-2 right-2 text-muted-foreground hover:text-foreground">
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </CardContent>
          </Card>

        </div>
      </div>

      {/* News Section */}
      <Card>
        <CardHeader>
          <CardTitle>News & Announcements</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "System Maintenance", date: "2 days ago", text: "System will be unavailable on Sunday 2am-4am for upgrades." },
            { title: "New Feature: Batch Processing", date: "5 days ago", text: "You can now process multiple movements in a single batch." },
            { title: "Q4 Inventory Planning", date: "1 week ago", text: "Please review your reorder points before the holiday season." },
          ].map((news, i) => (
            <div key={i} className="p-4 rounded-lg bg-muted/30 border space-y-2">
              <div className="flex justify-between items-start">
                <h4 className="font-semibold text-sm">{news.title}</h4>
                <span className="text-[10px] text-muted-foreground whitespace-nowrap">{news.date}</span>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2">{news.text}</p>
              <a href="#" className="text-xs text-primary hover:underline inline-block">Read More</a>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
