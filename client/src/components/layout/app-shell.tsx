import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Package, 
  MapPin, 
  ArrowRightLeft, 
  ClipboardCheck, 
  Users, 
  Building2, 
  LifeBuoy, 
  Search, 
  Bell, 
  ChevronDown, 
  LogOut,
  Menu,
  X,
  ChevronRight,
  Plus,
  Truck,
  FileText,
  Settings,
  Home,
  ShoppingBag,
  Warehouse,
  TrendingUp,
  MessageSquare,
  LayoutGrid,
  Calendar,
  GitBranch,
  UserCog,
  BookOpen,
  Mail,
  Activity,
  List
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  href?: string;
  active?: boolean;
  collapsed?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

function SidebarItem({ icon: Icon, label, href, active, collapsed, disabled, onClick }: SidebarItemProps) {
  const { toast } = useToast();
  
  const handleClick = (e: React.MouseEvent) => {
    if (disabled) {
      e.preventDefault();
      toast({
        title: "Feature Unavailable",
        description: "This feature is disabled in the demo version.",
        variant: "destructive",
      });
      return;
    }
    if (onClick) onClick();
  };

  const content = (
    <div 
      className={cn(
        "flex items-center gap-3 px-3 py-2 rounded-md transition-colors group relative",
        active 
          ? "bg-sidebar-primary text-sidebar-primary-foreground" 
          : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    >
      <Icon className={cn("h-5 w-5 shrink-0", collapsed && "mx-auto")} />
      {!collapsed && <span className="text-sm font-medium">{label}</span>}
      {collapsed && (
        <div className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground text-xs rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
          {label}
        </div>
      )}
    </div>
  );

  if (href && !disabled) {
    return (
      <Link href={href} onClick={handleClick} className="block mb-1">
        {content}
      </Link>
    );
  }

  return (
    <div onClick={handleClick} className="mb-1 cursor-pointer">
      {content}
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<string[]>(["warehouse"]);
  const { toast } = useToast();

  const toggleGroup = (groupId: string) => {
    setExpandedGroups(prev =>
      prev.includes(groupId) ? prev.filter(g => g !== groupId) : [...prev, groupId]
    );
  };

  const toggleSidebar = () => setCollapsed(!collapsed);
  const toggleMobile = () => setMobileOpen(!mobileOpen);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    if (e.target.value.length > 0) setSearchOpen(true);
    else setSearchOpen(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col h-screen overflow-hidden">
      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between p-4 border-b bg-sidebar text-sidebar-foreground">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={toggleMobile} className="text-sidebar-foreground">
            <Menu className="h-6 w-6" />
          </Button>
          <span className="font-bold text-lg">CoreFrame WMS</span>
        </div>
        <Avatar className="h-8 w-8">
          <AvatarFallback>JS</AvatarFallback>
        </Avatar>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside 
          className={cn(
            "bg-sidebar border-r border-sidebar-border flex flex-col transition-all duration-300 ease-in-out z-40",
            collapsed ? "w-16" : "w-64",
            "hidden lg:flex"
          )}
        >
          {/* Sidebar Header */}
          <div className={cn("p-4 flex items-center", collapsed ? "justify-center" : "justify-between")}>
            {!collapsed && (
              <div className="flex flex-col overflow-hidden">
                <span className="font-bold text-sidebar-foreground text-lg truncate">CoreFrame WMS</span>
                <span className="text-xs text-sidebar-foreground/60 truncate">Acme Manufacturing Inc.</span>
              </div>
            )}
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleSidebar} 
              className="text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent h-8 w-8"
            >
              {collapsed ? <ChevronRight className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>

          {/* Branch Selector */}
          {!collapsed && (
            <div className="px-4 mb-4">
              <div className="bg-sidebar-accent/50 rounded-md p-2 text-xs text-sidebar-foreground/80 flex items-center justify-between cursor-pointer hover:bg-sidebar-accent transition-colors border border-sidebar-border">
                <span className="truncate">Main Warehouse - Chicago</span>
                <ChevronDown className="h-3 w-3 opacity-50" />
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto py-2 px-2 space-y-2">
            {/* Home */}
            <SidebarItem 
              icon={Home} 
              label="Home" 
              href="/" 
              active={location === "/"} 
              collapsed={collapsed} 
            />

            {/* Warehouse Group */}
            <div>
              <button
                onClick={() => toggleGroup("warehouse")}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sidebar-foreground/70 hover:bg-sidebar-accent w-full transition-colors",
                  expandedGroups.includes("warehouse") && "text-emerald-600"
                )}
              >
                <Package className="h-5 w-5 shrink-0 text-emerald-600" />
                {!collapsed && (
                  <>
                    <span className="text-sm font-medium flex-1 text-left">Warehouse</span>
                    <ChevronDown className={cn("h-4 w-4 transition-transform", expandedGroups.includes("warehouse") ? "rotate-180" : "")} />
                  </>
                )}
              </button>
              {expandedGroups.includes("warehouse") && (
                <div className="pl-2 space-y-1">
                  <SidebarItem icon={ShoppingBag} label="Products" href="/warehouse/products" active={location.startsWith("/warehouse/products")} collapsed={collapsed} />
                  <SidebarItem icon={MapPin} label="Locations" collapsed={collapsed} disabled />
                  <SidebarItem icon={ArrowRightLeft} label="Stock Movements" collapsed={collapsed} disabled />
                  <SidebarItem icon={ClipboardCheck} label="Audits" collapsed={collapsed} disabled />
                  <SidebarItem icon={Truck} label="Suppliers" collapsed={collapsed} disabled />
                  <SidebarItem icon={FileText} label="Labels & Templates" collapsed={collapsed} disabled />
                </div>
              )}
            </div>

            {/* Teams Group */}
            <div>
              <button
                onClick={() => toggleGroup("teams")}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sidebar-foreground/70 hover:bg-sidebar-accent w-full transition-colors",
                  expandedGroups.includes("teams") && "text-purple-600"
                )}
              >
                <Users className="h-5 w-5 shrink-0 text-purple-600" />
                {!collapsed && (
                  <>
                    <span className="text-sm font-medium flex-1 text-left">Teams</span>
                    <ChevronDown className={cn("h-4 w-4 transition-transform", expandedGroups.includes("teams") ? "rotate-180" : "")} />
                  </>
                )}
              </button>
              {expandedGroups.includes("teams") && (
                <div className="pl-2 space-y-1">
                  <SidebarItem icon={Users} label="Members" collapsed={collapsed} disabled />
                  <SidebarItem icon={MessageSquare} label="Chat" collapsed={collapsed} disabled />
                  <SidebarItem icon={LayoutGrid} label="Kanban" collapsed={collapsed} disabled />
                  <SidebarItem icon={Calendar} label="Calendar" collapsed={collapsed} disabled />
                </div>
              )}
            </div>

            {/* Organization Group */}
            <div>
              <button
                onClick={() => toggleGroup("organization")}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sidebar-foreground/70 hover:bg-sidebar-accent w-full transition-colors",
                  expandedGroups.includes("organization") && "text-indigo-600"
                )}
              >
                <Building2 className="h-5 w-5 shrink-0 text-indigo-600" />
                {!collapsed && (
                  <>
                    <span className="text-sm font-medium flex-1 text-left">Organization</span>
                    <ChevronDown className={cn("h-4 w-4 transition-transform", expandedGroups.includes("organization") ? "rotate-180" : "")} />
                  </>
                )}
              </button>
              {expandedGroups.includes("organization") && (
                <div className="pl-2 space-y-1">
                  <SidebarItem icon={Building2} label="Profile" collapsed={collapsed} disabled />
                  <SidebarItem icon={GitBranch} label="Branches" collapsed={collapsed} disabled />
                  <SidebarItem icon={UserCog} label="Users & Roles" collapsed={collapsed} disabled />
                </div>
              )}
            </div>

            {/* Support Group */}
            <div>
              <button
                onClick={() => toggleGroup("support")}
                className="flex items-center gap-3 px-3 py-2 rounded-md text-sidebar-foreground/70 hover:bg-sidebar-accent w-full transition-colors"
              >
                <LifeBuoy className="h-5 w-5 shrink-0" />
                {!collapsed && (
                  <>
                    <span className="text-sm font-medium flex-1 text-left">Support</span>
                    <ChevronDown className={cn("h-4 w-4 transition-transform", expandedGroups.includes("support") ? "rotate-180" : "")} />
                  </>
                )}
              </button>
              {expandedGroups.includes("support") && (
                <div className="pl-2 space-y-1">
                  <SidebarItem icon={BookOpen} label="Help Center" collapsed={collapsed} disabled />
                  <SidebarItem icon={Mail} label="Contact Support" collapsed={collapsed} disabled />
                  <SidebarItem icon={Activity} label="System Status" collapsed={collapsed} disabled />
                  <SidebarItem icon={List} label="Changelog" collapsed={collapsed} disabled />
                </div>
              )}
            </div>
          </div>

        </aside>

        {/* Mobile Sidebar Overlay */}
        {mobileOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 lg:hidden" onClick={toggleMobile}>
            <div className="absolute left-0 top-0 bottom-0 w-64 bg-sidebar p-4 shadow-xl flex flex-col h-full" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <span className="font-bold text-sidebar-foreground text-xl">CoreFrame</span>
                <Button variant="ghost" size="icon" onClick={toggleMobile} className="text-sidebar-foreground">
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <nav className="space-y-1 flex-1">
                <SidebarItem icon={LayoutDashboard} label="Dashboard" href="/" active={location === "/"} onClick={toggleMobile} />
                <SidebarItem icon={Package} label="Products" href="/warehouse/products" active={location.startsWith("/warehouse/products")} onClick={toggleMobile} />
                <SidebarItem icon={MapPin} label="Locations" disabled />
                <SidebarItem icon={ArrowRightLeft} label="Stock Movements" disabled />
                <SidebarItem icon={ClipboardCheck} label="Audits" disabled />
              </nav>
            </div>
          </div>
        )}

        {/* Main Content Wrapper */}
        <main className="flex-1 flex flex-col min-w-0 bg-muted/20">
          {/* Top Header */}
          <header className="h-16 border-b bg-background px-6 flex items-center justify-between gap-4 shrink-0">
            {/* Global Search */}
            <div className="flex-1 max-w-xl relative">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search products, locations, suppliers..." 
                  className="pl-9 bg-muted/40 border-transparent focus:bg-background focus:border-input transition-all"
                  value={searchTerm}
                  onChange={handleSearch}
                  onBlur={() => setTimeout(() => setSearchOpen(false), 200)}
                />
              </div>
              {searchOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-popover border rounded-md shadow-lg p-2 z-50 animate-in fade-in zoom-in-95 duration-100">
                  <div className="text-xs font-medium text-muted-foreground px-2 py-1.5">Suggested</div>
                  <div className="space-y-0.5">
                    {["Ball Bearing 6203", "Hex Bolt M8", "Safety Gloves"].map(item => (
                      <div key={item} className="px-2 py-1.5 hover:bg-accent rounded text-sm cursor-pointer flex items-center gap-2">
                        <Search className="h-3 w-3 opacity-50" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="relative text-muted-foreground">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full border border-background"></span>
              </Button>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon" className="h-9 w-9 bg-red-500 hover:bg-red-600 text-white border-red-600 hover:border-red-700">
                    <Plus className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel className="text-xs uppercase font-semibold text-muted-foreground">Quick Add</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="gap-2 cursor-pointer">
                    <Package className="h-4 w-4" />
                    <span>Add Product</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="gap-2 cursor-pointer">
                    <Truck className="h-4 w-4" />
                    <span>Create Transfer</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="gap-2 cursor-pointer">
                    <FileText className="h-4 w-4" />
                    <span>New Shipment</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="gap-2 cursor-pointer">
                    <Users className="h-4 w-4" />
                    <span>Add Supplier</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              
              <div className="h-8 w-px bg-border mx-1"></div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="gap-2 px-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary/10 text-primary">JS</AvatarFallback>
                    </Avatar>
                    <div className="text-left hidden md:block">
                      <div className="text-sm font-medium leading-none">John Smith</div>
                      <div className="text-xs text-muted-foreground mt-0.5">Manager</div>
                    </div>
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive">Logout</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          {/* Page Content */}
          <div className="flex-1 overflow-auto p-6">
            <div className="max-w-7xl mx-auto h-full">
              {children}
            </div>
          </div>

          {/* Status Bar */}
          <footer className="h-8 bg-sidebar text-sidebar-foreground/80 text-xs flex items-center justify-between px-4 shrink-0 select-none">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span>Connected</span>
            </div>
            <div className="hidden md:block opacity-70">
              Acme Manufacturing Inc. / Main Warehouse - Chicago
            </div>
            <div className="opacity-70">
              Synced 2 minutes ago
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
