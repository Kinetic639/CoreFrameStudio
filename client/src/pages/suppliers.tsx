import React, { useState, useMemo, useEffect } from "react";
import { Link, useLocation, useRoute } from "wouter";
import { Search, Settings2, Plus, MoreHorizontal, ChevronDown, X, ArrowLeft, Wrench, Eye, EyeOff, GripVertical, RotateCcw, MapPin, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { businessAccounts, BusinessAccount } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

export default function SuppliersPage() {
  const [location, setLocation] = useLocation();
  const [match, params] = useRoute("/dashboard/warehouse/suppliers/list/:id");
  const selectedId = match ? params?.id : null;

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState<string>("");
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [columns, setColumns] = useState([
    { id: "company", label: "Supplier", visible: true },
    { id: "contact", label: "Contact Email", visible: true },
    { id: "phone", label: "Phone", visible: true },
    { id: "city", label: "City", visible: true },
    { id: "status", label: "Status", visible: true },
  ]);
  const [showColumnManager, setShowColumnManager] = useState(false);
  const [draggedColumn, setDraggedColumn] = useState<string | null>(null);
  const [visibleFilters, setVisibleFilters] = useState<string[]>(["industry", "city"]);
  const [showFilterManager, setShowFilterManager] = useState(false);
  const { toast } = useToast();

  const suppliers = businessAccounts.filter(a => a.partnerType === "vendor");
  
  const filteredSuppliers = useMemo(() => {
    return suppliers.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesIndustry = !selectedIndustry || s.industry === selectedIndustry;
      const matchesCity = !selectedCity || s.city === selectedCity;
      return matchesSearch && matchesIndustry && matchesCity;
    });
  }, [searchQuery, selectedIndustry, selectedCity]);

  const selectedSupplier = useMemo(() => suppliers.find(s => s.id === selectedId), [selectedId]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setSearchQuery(params.get("q") || "");
    setSelectedIndustry(params.get("industry") || "");
    setSelectedCity(params.get("city") || "");
  }, []);

  const updateSearch = (val: string) => {
    setSearchQuery(val);
    const url = new URL(window.location.href);
    if (val) url.searchParams.set("q", val);
    else url.searchParams.delete("q");
    window.history.replaceState({}, "", url.toString());
  };

  const updateIndustry = (ind: string) => {
    setSelectedIndustry(ind);
    const url = new URL(window.location.href);
    if (ind) url.searchParams.set("industry", ind);
    else url.searchParams.delete("industry");
    window.history.replaceState({}, "", url.toString());
  };

  const updateCity = (cty: string) => {
    setSelectedCity(cty);
    const url = new URL(window.location.href);
    if (cty) url.searchParams.set("city", cty);
    else url.searchParams.delete("city");
    window.history.replaceState({}, "", url.toString());
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedIndustry("");
    setSelectedCity("");
    const url = new URL(window.location.href);
    url.search = "";
    window.history.replaceState({}, "", url.toString());
  };

  const industries = ["Manufacturing", "Distribution", "Components", "Logistics"];
  const cities = ["Newark", "Chicago", "Dallas", "Los Angeles", "Seattle"];

  const handleRowClick = (id: string) => {
    const currentSearch = window.location.search;
    setLocation(`/dashboard/warehouse/suppliers/list/${id}${currentSearch}`);
  };

  const handleCloseDetail = () => {
    const currentSearch = window.location.search;
    setLocation(`/dashboard/warehouse/suppliers/list${currentSearch}`);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] -m-6">
      <div className="bg-background border-b px-6 py-2 flex items-center text-sm text-muted-foreground shrink-0 h-9">
        <Link href="/dashboard/warehouse/suppliers/list">
          <a className="hover:text-foreground cursor-pointer transition-colors">Suppliers</a>
        </Link>
        {selectedId && selectedSupplier && (
          <>
            <span className="mx-2 text-muted-foreground/50">/</span>
            <span className="text-foreground font-medium truncate">{selectedSupplier.name}</span>
          </>
        )}
      </div>

      <div className="bg-background border-b px-4 py-2 flex items-center gap-2 shrink-0 h-12">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search suppliers..." className="pl-9 h-9 bg-muted/30 border-input" value={searchQuery} onChange={(e) => updateSearch(e.target.value)} />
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
            {["industry", "city"].map(f => (
              <DropdownMenuItem key={f} onSelect={(e) => e.preventDefault()} onClick={() => setVisibleFilters(v => v.includes(f) ? v.filter(x => x !== f) : [...v, f])} className="cursor-pointer">
                <Checkbox checked={visibleFilters.includes(f)} className="mr-2" />
                {f === "industry" ? "Industry" : "City"}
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
        {visibleFilters.includes("industry") && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className={cn("h-9 font-normal", selectedIndustry ? "text-primary bg-primary/10" : "text-muted-foreground")}>
                <Building2 className="h-3.5 w-3.5 mr-2 text-muted-foreground/70" />
                Industry
                <ChevronDown className="h-3 w-3 ml-1 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="start">
              <DropdownMenuLabel>Filter by Industry</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {industries.map(ind => (
                <DropdownMenuItem key={ind} onSelect={(e) => e.preventDefault()} onClick={() => updateIndustry(selectedIndustry === ind ? "" : ind)}>
                  <Checkbox checked={selectedIndustry === ind} className="mr-2" />
                  {ind}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-xs justify-center text-muted-foreground" onClick={() => updateIndustry("")}>
                Clear Filter
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        {visibleFilters.includes("city") && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className={cn("h-9 font-normal", selectedCity ? "text-primary bg-primary/10" : "text-muted-foreground")}>
                <MapPin className="h-3.5 w-3.5 mr-2 text-muted-foreground/70" />
                City
                <ChevronDown className="h-3 w-3 ml-1 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="start">
              <DropdownMenuLabel>Filter by City</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {cities.map(cty => (
                <DropdownMenuItem key={cty} onSelect={(e) => e.preventDefault()} onClick={() => updateCity(selectedCity === cty ? "" : cty)}>
                  <Checkbox checked={selectedCity === cty} className="mr-2" />
                  {cty}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-xs justify-center text-muted-foreground" onClick={() => updateCity("")}>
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
              {filteredSuppliers.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground text-sm">No suppliers found matching your filters.</div>
              ) : (
                filteredSuppliers.map(supplier => (
                  <div key={supplier.id} onClick={() => handleRowClick(supplier.id)} className={cn("flex items-center px-4 py-3 hover:bg-muted/50 cursor-pointer transition-colors group", selectedId === supplier.id ? "bg-primary/5 hover:bg-primary/10 border-l-2 border-l-primary pl-[14px]" : "border-l-2 border-l-transparent")}>
                    {columns.filter(c => c.visible).map(col => (
                      <div key={col.id} className="flex-1 px-2 text-sm">
                        {col.id === "company" && <span className="font-medium text-foreground">{supplier.name}</span>}
                        {col.id === "contact" && <span className="text-xs text-muted-foreground">{supplier.email}</span>}
                        {col.id === "phone" && <span className="text-xs text-muted-foreground">{supplier.phone}</span>}
                        {col.id === "city" && <span className="text-xs">{supplier.city}</span>}
                        {col.id === "status" && <Badge variant="outline" className={supplier.status === "Active" ? "bg-green-50 text-green-700 border-green-200" : supplier.status === "Suspended" ? "bg-red-50 text-red-700 border-red-200" : "bg-gray-50 text-gray-700 border-gray-200"}>{supplier.status}</Badge>}
                      </div>
                    ))}
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
          <div className="border-t px-4 py-2 bg-background text-xs text-muted-foreground">
            {filteredSuppliers.length} suppliers
          </div>
        </div>

        {selectedId && selectedSupplier && (
          <div className="flex-1 flex flex-col bg-background shadow-xl z-20 animate-in slide-in-from-right-96 duration-300 h-full absolute right-0 top-0 bottom-0 w-full lg:static lg:w-auto lg:relative lg:translate-x-0">
            <div className="h-14 border-b flex items-center justify-between px-4 lg:px-6 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleCloseDetail}>
                  <ArrowLeft className="h-4 w-4 lg:hidden" />
                  <X className="h-4 w-4 hidden lg:block" />
                </Button>
                <Separator orientation="vertical" className="h-4" />
                <span className="text-sm font-medium text-muted-foreground">Supplier Details</span>
              </div>
            </div>

            <ScrollArea className="flex-1 w-full">
              <div className="p-6 max-w-4xl">
                <div className="space-y-6">
                  <div>
                    <h1 className="text-2xl font-bold text-foreground mb-2">{selectedSupplier.name}</h1>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                      <span className="font-mono">{selectedSupplier.email}</span>
                      <Badge variant="outline">{selectedSupplier.industry}</Badge>
                      <Badge className={selectedSupplier.status === "Active" ? "bg-green-50 text-green-700 border-green-200" : "bg-red-50 text-red-700 border-red-200"}>{selectedSupplier.status}</Badge>
                    </div>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>Contact Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Email</p>
                        <p className="text-sm font-medium">{selectedSupplier.email}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Phone</p>
                        <p className="text-sm font-medium">{selectedSupplier.phone}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Address</p>
                        <p className="text-sm font-medium">{selectedSupplier.address}, {selectedSupplier.city}, {selectedSupplier.country}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Website</p>
                        <p className="text-sm font-medium">{selectedSupplier.website}</p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Business Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Industry</p>
                        <p className="text-sm font-medium">{selectedSupplier.industry}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Payment Terms</p>
                        <p className="text-sm font-medium">{selectedSupplier.paymentTerms}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Tax ID</p>
                        <p className="text-sm font-medium">{selectedSupplier.taxId}</p>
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
