import React, { useState, useMemo, useEffect } from "react";
import { Link, useLocation, useRoute } from "wouter";
import { Search, Settings2, Plus, MoreHorizontal, ChevronDown, X, ArrowLeft, Wrench, Eye, EyeOff, GripVertical, RotateCcw, MapPin, Building2, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { contacts, Contact } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

export default function ContactsPage() {
  const [location, setLocation] = useLocation();
  const [match, params] = useRoute("/dashboard/teams/contacts/:id");
  const selectedId = match ? params?.id : null;

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedScope, setSelectedScope] = useState<string>("");
  const [selectedCompany, setSelectedCompany] = useState<string>("");
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [columns, setColumns] = useState([
    { id: "name", label: "Name", visible: true },
    { id: "email", label: "Email", visible: true },
    { id: "phone", label: "Phone", visible: true },
    { id: "company", label: "Company", visible: true },
    { id: "scope", label: "Scope", visible: true },
  ]);
  const [visibleFilters, setVisibleFilters] = useState<string[]>(["scope", "company"]);
  const [showFilterManager, setShowFilterManager] = useState(false);
  const { toast } = useToast();
  
  const filteredContacts = useMemo(() => {
    return contacts.filter(c => {
      const matchesSearch = `${c.firstName} ${c.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) || c.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesScope = !selectedScope || c.scope === selectedScope;
      const matchesCompany = !selectedCompany || c.company === selectedCompany;
      return matchesSearch && matchesScope && matchesCompany;
    });
  }, [searchQuery, selectedScope, selectedCompany]);

  const selectedContact = useMemo(() => contacts.find(c => c.id === selectedId), [selectedId]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setSearchQuery(params.get("q") || "");
    setSelectedScope(params.get("scope") || "");
    setSelectedCompany(params.get("company") || "");
  }, []);

  const updateSearch = (val: string) => {
    setSearchQuery(val);
    const url = new URL(window.location.href);
    if (val) url.searchParams.set("q", val);
    else url.searchParams.delete("q");
    window.history.replaceState({}, "", url.toString());
  };

  const updateScope = (scope: string) => {
    setSelectedScope(scope);
    const url = new URL(window.location.href);
    if (scope) url.searchParams.set("scope", scope);
    else url.searchParams.delete("scope");
    window.history.replaceState({}, "", url.toString());
  };

  const updateCompany = (comp: string) => {
    setSelectedCompany(comp);
    const url = new URL(window.location.href);
    if (comp) url.searchParams.set("company", comp);
    else url.searchParams.delete("company");
    window.history.replaceState({}, "", url.toString());
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedScope("");
    setSelectedCompany("");
    const url = new URL(window.location.href);
    url.search = "";
    window.history.replaceState({}, "", url.toString());
  };

  const companies = Array.from(new Set(contacts.filter(c => c.company).map(c => c.company || "")));

  const handleRowClick = (id: string) => {
    const currentSearch = window.location.search;
    setLocation(`/dashboard/teams/contacts/${id}${currentSearch}`);
  };

  const handleCloseDetail = () => {
    const currentSearch = window.location.search;
    setLocation(`/dashboard/teams/contacts${currentSearch}`);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] -m-6">
      <div className="bg-background border-b px-6 py-2 flex items-center text-sm text-muted-foreground shrink-0 h-9">
        <Link href="/dashboard/teams/contacts">
          <a className="hover:text-foreground cursor-pointer transition-colors">Contacts</a>
        </Link>
        {selectedId && selectedContact && (
          <>
            <span className="mx-2 text-muted-foreground/50">/</span>
            <span className="text-foreground font-medium truncate">{selectedContact.firstName} {selectedContact.lastName}</span>
          </>
        )}
      </div>

      <div className="bg-background border-b px-4 py-2 flex items-center gap-2 shrink-0 h-12">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search contacts..." className="pl-9 h-9 bg-muted/30 border-input" value={searchQuery} onChange={(e) => updateSearch(e.target.value)} />
        </div>
        <div className="h-6 w-px bg-border" />
        <DropdownMenu open={showFilterManager} onOpenChange={setShowFilterManager}>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-9 border-dashed text-muted-foreground hover:text-foreground">
              <Settings2 className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="start">
            <DropdownMenuLabel className="text-xs uppercase font-semibold">Available Filters</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {["scope", "company"].map(f => (
              <DropdownMenuItem key={f} onSelect={(e) => e.preventDefault()} onClick={() => setVisibleFilters(v => v.includes(f) ? v.filter(x => x !== f) : [...v, f])} className="cursor-pointer">
                <Checkbox checked={visibleFilters.includes(f)} className="mr-2" />
                {f === "scope" ? "Visibility" : "Company"}
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={clearAllFilters} className="text-xs justify-center text-muted-foreground cursor-pointer">
              <RotateCcw className="h-3 w-3 mr-1" /> Clear all filters
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="flex-1" />
        <Button variant="outline" size="sm" className="h-9">
          <Plus className="h-4 w-4 mr-1" /> New
        </Button>
      </div>

      <div className="bg-background border-b px-4 py-2 flex flex-wrap items-center gap-2 shrink-0">
        {visibleFilters.includes("scope") && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className={cn("h-9 font-normal", selectedScope ? "text-primary bg-primary/10" : "text-muted-foreground")}>
                <User className="h-3.5 w-3.5 mr-2 text-muted-foreground/70" />
                Visibility
                <ChevronDown className="h-3 w-3 ml-1 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="start">
              <DropdownMenuLabel>Filter by Visibility</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {["public", "private"].map(scope => (
                <DropdownMenuItem key={scope} onSelect={(e) => e.preventDefault()} onClick={() => updateScope(selectedScope === scope ? "" : scope)}>
                  <Checkbox checked={selectedScope === scope} className="mr-2" />
                  {scope === "public" ? "Public" : "Private"}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-xs justify-center text-muted-foreground" onClick={() => updateScope("")}>
                Clear Filter
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        {visibleFilters.includes("company") && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className={cn("h-9 font-normal", selectedCompany ? "text-primary bg-primary/10" : "text-muted-foreground")}>
                <Building2 className="h-3.5 w-3.5 mr-2 text-muted-foreground/70" />
                Company
                <ChevronDown className="h-3 w-3 ml-1 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="start">
              <DropdownMenuLabel>Filter by Company</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {companies.map(comp => (
                <DropdownMenuItem key={comp} onSelect={(e) => e.preventDefault()} onClick={() => updateCompany(selectedCompany === comp ? "" : comp)}>
                  <Checkbox checked={selectedCompany === comp} className="mr-2" />
                  {comp}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-xs justify-center text-muted-foreground" onClick={() => updateCompany("")}>
                Clear Filter
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      <div className="flex flex-1 overflow-hidden relative">
        <div className={cn("flex flex-col bg-muted/10 transition-all duration-300 ease-in-out overflow-hidden h-full border-r", selectedId ? "hidden lg:flex lg:w-[300px] lg:flex-none absolute lg:static inset-0 z-10 bg-background" : "w-full relative")}>
          <div className="flex items-center px-4 py-2 border-b bg-muted/30 text-xs font-medium text-muted-foreground sticky top-0 z-10">
            {columns.filter(c => c.visible).map(col => (
              <div key={col.id} className="flex-1 px-2">
                {col.label}
              </div>
            ))}
          </div>
          <ScrollArea className="flex-1">
            <div className="divide-y divide-border/50">
              {filteredContacts.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground text-sm">No contacts found matching your filters.</div>
              ) : (
                filteredContacts.map(contact => (
                  <div key={contact.id} onClick={() => handleRowClick(contact.id)} className={cn("flex items-center px-4 py-3 hover:bg-muted/50 cursor-pointer transition-colors group", selectedId === contact.id ? "bg-primary/5 hover:bg-primary/10 border-l-2 border-l-primary pl-[14px]" : "border-l-2 border-l-transparent")}>
                    {columns.filter(c => c.visible).map(col => (
                      <div key={col.id} className="flex-1 px-2 text-sm">
                        {col.id === "name" && <span className="font-medium text-foreground">{contact.firstName} {contact.lastName}</span>}
                        {col.id === "email" && <span className="text-xs text-muted-foreground">{contact.email}</span>}
                        {col.id === "phone" && <span className="text-xs text-muted-foreground">{contact.phone}</span>}
                        {col.id === "company" && <span className="text-xs">{contact.company || "-"}</span>}
                        {col.id === "scope" && <Badge variant="outline" className={contact.scope === "public" ? "bg-blue-50 text-blue-700 border-blue-200" : "bg-gray-50 text-gray-700 border-gray-200"}>{contact.scope === "public" ? "Public" : "Private"}</Badge>}
                      </div>
                    ))}
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
          <div className="border-t px-4 py-2 bg-background text-xs text-muted-foreground">
            {filteredContacts.length} contacts
          </div>
        </div>

        {selectedId && selectedContact && (
          <div className="flex-1 flex flex-col bg-background shadow-xl z-20 animate-in slide-in-from-right-96 duration-300 h-full absolute right-0 top-0 bottom-0 w-full lg:static lg:w-auto lg:relative lg:translate-x-0">
            <div className="h-14 border-b flex items-center justify-between px-4 lg:px-6 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleCloseDetail}>
                  <ArrowLeft className="h-4 w-4 lg:hidden" />
                  <X className="h-4 w-4 hidden lg:block" />
                </Button>
                <Separator orientation="vertical" className="h-4" />
                <span className="text-sm font-medium text-muted-foreground">Contact Details</span>
              </div>
            </div>

            <ScrollArea className="flex-1 w-full">
              <div className="p-6 max-w-4xl">
                <div className="space-y-6">
                  <div>
                    <h1 className="text-2xl font-bold text-foreground mb-2">{selectedContact.firstName} {selectedContact.lastName}</h1>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                      <span className="font-mono">{selectedContact.email}</span>
                      {selectedContact.title && <Badge variant="outline">{selectedContact.title}</Badge>}
                      <Badge className={selectedContact.scope === "public" ? "bg-blue-50 text-blue-700 border-blue-200" : "bg-gray-50 text-gray-700 border-gray-200"}>{selectedContact.scope === "public" ? "Public" : "Private"}</Badge>
                    </div>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>Contact Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Email</p>
                        <p className="text-sm font-medium">{selectedContact.email}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Phone</p>
                        <p className="text-sm font-medium">{selectedContact.phone}</p>
                      </div>
                      {selectedContact.title && (
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Title</p>
                          <p className="text-sm font-medium">{selectedContact.title}</p>
                        </div>
                      )}
                      {selectedContact.company && (
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Company</p>
                          <p className="text-sm font-medium">{selectedContact.company}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Visibility</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Scope</p>
                        <Badge className={selectedContact.scope === "public" ? "bg-blue-50 text-blue-700 border-blue-200" : "bg-gray-50 text-gray-700 border-gray-200"}>{selectedContact.scope === "public" ? "Public - Visible to all" : "Private - Only for you"}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </ScrollArea>
          </div>
        )}
      </div>
    </div>
  );
}
