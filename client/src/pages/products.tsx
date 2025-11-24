import React, { useState, useMemo, useEffect } from "react";
import { Link, useLocation, useRoute } from "wouter";
import { 
  Search, 
  Filter, 
  Plus, 
  LayoutGrid, 
  List as ListIcon, 
  Table as TableIcon,
  MoreHorizontal,
  ChevronDown,
  ArrowUpDown,
  Check,
  X,
  MapPin,
  Box,
  Tag,
  Hash,
  Layers,
  Printer,
  Share2,
  Edit,
  History,
  BarChart3,
  ArrowLeft,
  Package,
  Settings2,
  GripVertical,
  Eye,
  EyeOff,
  FileText,
  RotateCcw,
  Wrench
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { 
  products, 
  categories, 
  suppliers, 
  Product 
} from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Column {
  id: string;
  label: string;
  visible: boolean;
  width?: string;
}

interface FilterOption {
  id: string;
  label: string;
  icon: React.ElementType;
}

export default function ProductsPage() {
  const [location, setLocation] = useLocation();
  const [match, params] = useRoute("/warehouse/products/:id");
  const selectedId = match ? params?.id : null;

  // URL Query Params State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<string>("");
  const [quantityRange, setQuantityRange] = useState<{ min: number; max: number } | null>(null);
  
  // Keep track of selected items for bulk actions
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  
  // Column visibility and order
  const [columns, setColumns] = useState<Column[]>([
    { id: "product", label: "Product", visible: true },
    { id: "category", label: "Category", visible: true },
    { id: "sku", label: "SKU", visible: true },
    { id: "quantity", label: "Quantity on hand", visible: true },
    { id: "price", label: "Price", visible: true },
  ]);
  const [showColumnManager, setShowColumnManager] = useState(false);
  const [draggedColumn, setDraggedColumn] = useState<string | null>(null);
  
  // Filter visibility
  const availableFilters: FilterOption[] = [
    { id: "location", label: "Location", icon: MapPin },
    { id: "product-name", label: "Product name", icon: Package },
    { id: "description", label: "Description", icon: FileText },
    { id: "product-type", label: "Product type", icon: Box },
    { id: "category", label: "Category", icon: Layers },
    { id: "quantity-range", label: "Quantity range", icon: Hash },
    { id: "barcode", label: "Barcode", icon: Hash },
    { id: "brand", label: "Brand", icon: Tag },
  ];
  
  const [visibleFilters, setVisibleFilters] = useState<string[]>([
    "location", "product-type", "category", "quantity-range"
  ]);
  const [showFilterManager, setShowFilterManager] = useState(false);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  
  const { toast } = useToast();

  // Filter logic
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.sku.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(p.category);
      const matchesQuantity = !quantityRange || (p.stockLevel >= quantityRange.min && p.stockLevel <= quantityRange.max);
      
      return matchesSearch && matchesCategory && matchesQuantity;
    });
  }, [searchQuery, selectedCategories, quantityRange]);

  const selectedProduct = useMemo(() => 
    products.find(p => p.id === selectedId), 
  [selectedId]);

  // Sync filters with URL on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("q")) setSearchQuery(params.get("q") || "");
    if (params.get("categories")) {
        setSelectedCategories(params.get("categories")?.split(",") || []);
    }
    if (params.get("location")) {
        setSelectedLocation(params.get("location") || "");
    }
    if (params.get("minQty") && params.get("maxQty")) {
        setQuantityRange({
            min: parseInt(params.get("minQty") || "0"),
            max: parseInt(params.get("maxQty") || "9999")
        });
    }
  }, []);

  const updateSearch = (val: string) => {
    setSearchQuery(val);
    const url = new URL(window.location.href);
    if (val) url.searchParams.set("q", val);
    else url.searchParams.delete("q");
    window.history.replaceState({}, "", url.toString());
  };

  const updateCategories = (cats: string[]) => {
    setSelectedCategories(cats);
    const url = new URL(window.location.href);
    if (cats.length > 0) url.searchParams.set("categories", cats.join(","));
    else url.searchParams.delete("categories");
    window.history.replaceState({}, "", url.toString());
  };

  const updateLocation = (loc: string) => {
    setSelectedLocation(loc);
    const url = new URL(window.location.href);
    if (loc) url.searchParams.set("location", loc);
    else url.searchParams.delete("location");
    window.history.replaceState({}, "", url.toString());
  };

  const updateQuantityRange = (min: number, max: number) => {
    setQuantityRange(min !== undefined && max !== undefined ? { min, max } : null);
    const url = new URL(window.location.href);
    if (min !== undefined && max !== undefined) {
      url.searchParams.set("minQty", min.toString());
      url.searchParams.set("maxQty", max.toString());
    } else {
      url.searchParams.delete("minQty");
      url.searchParams.delete("maxQty");
    }
    window.history.replaceState({}, "", url.toString());
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setSelectedLocation("");
    setQuantityRange(null);
    const url = new URL(window.location.href);
    url.search = "";
    window.history.replaceState({}, "", url.toString());
  };

  const toggleSelection = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter(i => i !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const handleRowClick = (id: string) => {
    // Preserve query params
    const currentSearch = window.location.search;
    setLocation(`/warehouse/products/${id}${currentSearch}`);
  };

  const handleCloseDetail = () => {
    const currentSearch = window.location.search;
    setLocation(`/warehouse/products${currentSearch}`);
  };

  const toggleColumnVisibility = (columnId: string) => {
    setColumns(cols => cols.map(c => 
      c.id === columnId ? { ...c, visible: !c.visible } : c
    ));
  };

  const moveColumn = (fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= columns.length) return;
    const newCols = [...columns];
    const [moved] = newCols.splice(fromIndex, 1);
    newCols.splice(toIndex, 0, moved);
    setColumns(newCols);
  };

  const toggleFilterVisibility = (filterId: string) => {
    setVisibleFilters(filters =>
      filters.includes(filterId)
        ? filters.filter(f => f !== filterId)
        : [...filters, filterId]
    );
  };

  const resetFilters = () => {
    setVisibleFilters(["location", "product-type", "category", "quantity-range"]);
  };

  const locations = ["Main Warehouse", "Chicago", "New York", "Los Angeles", "Houston"];
  const quantityRanges = [
    { label: "All", min: 0, max: 99999 },
    { label: "Low (0-50)", min: 0, max: 50 },
    { label: "Medium (51-200)", min: 51, max: 200 },
    { label: "High (200+)", min: 200, max: 99999 },
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] -m-6">
      {/* Breadcrumb Row */}
      <div className="bg-background border-b px-6 py-2 flex items-center text-sm text-muted-foreground shrink-0 h-9">
        <Link href="/warehouse/products">
          <a className="hover:text-foreground cursor-pointer transition-colors">Products</a>
        </Link>
        {selectedId && selectedProduct && (
          <>
            <span className="mx-2 text-muted-foreground/50">/</span>
            <span className="text-foreground font-medium truncate">{selectedProduct.name}</span>
          </>
        )}
      </div>

      {/* Top Bar - Search & Actions */}
      <div className="bg-background border-b px-4 py-2 flex items-center gap-2 shrink-0 h-12">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search products..." 
            className="pl-9 h-9 bg-muted/30 border-input"
            value={searchQuery}
            onChange={(e) => updateSearch(e.target.value)}
          />
        </div>
        
        <div className="h-6 w-px bg-border" />

        <DropdownMenu open={showFilterManager} onOpenChange={setShowFilterManager}>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-9 border-dashed text-muted-foreground hover:text-foreground">
              <Settings2 className="h-4 w-4 mr-2" />
              All filters
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="start">
            <DropdownMenuLabel className="text-xs uppercase font-semibold">Available Filters</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {availableFilters.map((filter) => (
              <DropdownMenuItem
                key={filter.id}
                onSelect={(e) => e.preventDefault()}
                onClick={() => toggleFilterVisibility(filter.id)}
                className="cursor-pointer"
              >
                <Checkbox
                  checked={visibleFilters.includes(filter.id)}
                  className="mr-2"
                  onClick={(e) => e.stopPropagation()}
                />
                {filter.label}
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={clearAllFilters}
              className="text-xs justify-center text-muted-foreground cursor-pointer"
            >
              <RotateCcw className="h-3 w-3 mr-1" />
              Clear all filters
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="flex-1" />

        <div className="flex items-center gap-2">
            <div className="flex items-center">
                <Switch id="variants" size="sm" />
                <label htmlFor="variants" className="ml-2 text-xs text-muted-foreground font-normal whitespace-nowrap">Show variants</label>
            </div>
            <Button variant="outline" size="sm" className="h-9">
                <Plus className="h-4 w-4 mr-1" /> New
            </Button>
            <Button className="h-9 bg-amber-400 hover:bg-amber-500 text-amber-950 font-medium border border-amber-500/20">
                Reorder
            </Button>
        </div>
      </div>

      {/* Filters Bar - Wrapping */}
      <div className="bg-background border-b px-4 py-2 flex flex-wrap items-center gap-2 shrink-0">
        <Popover open={showColumnManager} onOpenChange={setShowColumnManager}>
          <PopoverTrigger asChild>
            <Button 
              variant="outline" 
              size="icon"
              className="h-9 w-9 text-muted-foreground hover:text-foreground"
              title="Manage columns"
            >
              <Wrench className="h-4 w-4" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-56 p-2" align="start">
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground px-2 py-1">Drag to reorder</p>
              {columns.map((col, idx) => (
                <div
                  key={col.id}
                  draggable
                  onDragStart={() => setDraggedColumn(col.id)}
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.dataTransfer!.dropEffect = "move";
                    setDragOverIndex(idx);
                  }}
                  onDragLeave={() => {
                    if (dragOverIndex === idx) {
                      setDragOverIndex(null);
                    }
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (draggedColumn) {
                      const draggedIdx = columns.findIndex(c => c.id === draggedColumn);
                      if (draggedIdx !== idx) {
                        moveColumn(draggedIdx, idx);
                      }
                    }
                    setDraggedColumn(null);
                    setDragOverIndex(null);
                  }}
                  onDragEnd={() => {
                    setDraggedColumn(null);
                    setDragOverIndex(null);
                  }}
                  className={cn(
                    "flex items-center gap-2 p-2 rounded group cursor-move transition-colors",
                    dragOverIndex === idx && draggedColumn ? "bg-primary/20 border-l-2 border-l-primary pl-[6px]" : "hover:bg-muted/50"
                  )}
                >
                  <GripVertical className="h-3 w-3 text-muted-foreground/40 group-hover:text-muted-foreground shrink-0" />
                  <Checkbox
                    checked={col.visible}
                    onCheckedChange={() => toggleColumnVisibility(col.id)}
                    onClick={e => e.stopPropagation()}
                    className="shrink-0"
                  />
                  <span className="text-sm flex-1 truncate">{col.label}</span>
                  {col.visible ? (
                    <Eye className="h-3 w-3 text-primary shrink-0" />
                  ) : (
                    <EyeOff className="h-3 w-3 text-muted-foreground/40 shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        {visibleFilters.includes("location") && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className={cn("h-9 font-normal", selectedLocation ? "text-primary bg-primary/10" : "text-muted-foreground")}>
                <MapPin className="h-3.5 w-3.5 mr-2 text-muted-foreground/70" />
                Location
                <ChevronDown className="h-3 w-3 ml-1 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="start">
              <DropdownMenuLabel>Filter by Location</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {locations.map(loc => (
                <DropdownMenuItem 
                  key={loc} 
                  onSelect={(e) => e.preventDefault()}
                  onClick={() => updateLocation(selectedLocation === loc ? "" : loc)}
                >
                  <Checkbox 
                    checked={selectedLocation === loc}
                    className="mr-2"
                  />
                  {loc}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                className="text-xs justify-center text-muted-foreground"
                onClick={() => updateLocation("")}
              >
                Clear Filter
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        {visibleFilters.includes("product-type") && (
          <Button variant="ghost" size="sm" className="h-9 text-muted-foreground font-normal">
            <Box className="h-3.5 w-3.5 mr-2 text-muted-foreground/70" />
            Product type
            <ChevronDown className="h-3 w-3 ml-1 opacity-50" />
          </Button>
        )}

        {visibleFilters.includes("category") && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className={cn("h-9 font-normal", selectedCategories.length > 0 ? "text-primary bg-primary/10" : "text-muted-foreground")}>
                <Layers className="h-3.5 w-3.5 mr-2 text-muted-foreground/70" />
                Category
                <ChevronDown className="h-3 w-3 ml-1 opacity-50" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="start">
                <DropdownMenuLabel>Filter by Category</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {categories.map(cat => (
                    <DropdownMenuItem 
                        key={cat.id} 
                        onSelect={(e) => e.preventDefault()}
                        onClick={() => {
                            let newCats;
                            if (selectedCategories.includes(cat.label)) {
                                newCats = selectedCategories.filter(c => c !== cat.label);
                            } else {
                                newCats = [...selectedCategories, cat.label];
                            }
                            updateCategories(newCats);
                        }}
                    >
                        <Checkbox 
                            checked={selectedCategories.includes(cat.label)}
                            className="mr-2"
                        />
                        {cat.label}
                    </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                    className="text-xs justify-center text-muted-foreground"
                    onClick={() => updateCategories([])}
                >
                    Clear Filters
                </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        {visibleFilters.includes("quantity-range") && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className={cn("h-9 font-normal", quantityRange ? "text-primary bg-primary/10" : "text-muted-foreground")}>
                <Hash className="h-3.5 w-3.5 mr-2 text-muted-foreground/70" />
                Quantity range
                <ChevronDown className="h-3 w-3 ml-1 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="start">
              <DropdownMenuLabel>Filter by Quantity</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {quantityRanges.map(range => (
                <DropdownMenuItem 
                  key={range.label} 
                  onSelect={(e) => e.preventDefault()}
                  onClick={() => {
                    if (quantityRange?.min === range.min && quantityRange?.max === range.max) {
                      updateQuantityRange(undefined as any, undefined as any);
                    } else {
                      updateQuantityRange(range.min, range.max);
                    }
                  }}
                >
                  <Checkbox 
                    checked={quantityRange?.min === range.min && quantityRange?.max === range.max}
                    className="mr-2"
                  />
                  {range.label}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                className="text-xs justify-center text-muted-foreground"
                onClick={() => updateQuantityRange(undefined as any, undefined as any)}
              >
                Clear Filter
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>


      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Table / List Section */}
        <div className={cn(
          "flex flex-col bg-muted/10 transition-all duration-300 ease-in-out overflow-hidden h-full border-r",
          selectedId ? "hidden lg:flex lg:w-[300px] lg:flex-none absolute lg:static inset-0 z-10 bg-background" : "w-full relative"
        )}>
            {/* Table Header */}
            <div className="flex items-center px-4 py-2 border-b bg-muted/30 text-xs font-medium text-muted-foreground sticky top-0 z-10">
                {!selectedId && (
                    <div className="w-8 flex justify-center shrink-0">
                        <Checkbox 
                            checked={selectedItems.length === filteredProducts.length && filteredProducts.length > 0}
                            onCheckedChange={(checked) => {
                                if (checked) setSelectedItems(filteredProducts.map(p => p.id));
                                else setSelectedItems([]);
                            }}
                        />
                    </div>
                )}
                {columns.filter(c => c.visible).map((col, idx) => {
                  if (col.id === "product") {
                    return (
                      <div key={col.id} className="flex-1 px-2 cursor-pointer hover:text-foreground flex items-center gap-1">
                        {col.label} <ArrowUpDown className="h-3 w-3" />
                      </div>
                    );
                  }
                  if (col.id === "price" || col.id === "quantity") {
                    return (
                      <div key={col.id} className="w-32 px-2 text-right cursor-pointer hover:text-foreground">
                        {col.label}
                      </div>
                    );
                  }
                  return (
                    <div key={col.id} className="w-32 px-2 cursor-pointer hover:text-foreground">
                      {col.label}
                    </div>
                  );
                })}
            </div>

            {/* Table Body */}
            <ScrollArea className="flex-1">
                <div className="divide-y divide-border/50">
                    {filteredProducts.length === 0 ? (
                        <div className="p-8 text-center text-muted-foreground text-sm">
                            No products found matching your filters.
                        </div>
                    ) : (
                        filteredProducts.map(product => (
                            <div 
                                key={product.id}
                                onClick={() => handleRowClick(product.id)}
                                className={cn(
                                    "flex items-center px-4 py-3 hover:bg-muted/50 cursor-pointer transition-colors group",
                                    selectedId === product.id ? "bg-primary/5 hover:bg-primary/10 border-l-2 border-l-primary pl-[14px]" : "border-l-2 border-l-transparent"
                                )}
                            >
                                {!selectedId && (
                                    <div className="w-8 flex justify-center shrink-0" onClick={(e) => e.stopPropagation()}>
                                        <Checkbox 
                                            checked={selectedItems.includes(product.id)}
                                            onCheckedChange={() => toggleSelection(product.id, { stopPropagation: () => {} } as any)}
                                        />
                                    </div>
                                )}
                                
                                {columns.filter(c => c.visible).map((col) => {
                                  if (col.id === "product") {
                                    return (
                                      <div key={col.id} className="flex-1 px-2 min-w-0">
                                        <div className="flex items-center gap-3">
                                          <div className="h-9 w-9 rounded border bg-white shrink-0 overflow-hidden p-0.5">
                                            <img src={product.image} alt="" className="h-full w-full object-cover rounded-sm" />
                                          </div>
                                          <div className="min-w-0">
                                            <div className="font-medium text-sm truncate text-foreground group-hover:text-primary transition-colors">
                                              {product.name}
                                            </div>
                                            <div className="text-xs text-muted-foreground font-mono truncate">
                                              {product.sku}
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    );
                                  }
                                  if (col.id === "category") {
                                    return (
                                      <div key={col.id} className="w-32 px-2 text-xs">
                                        <Badge variant="secondary" className="font-normal text-muted-foreground bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100">
                                          {product.category}
                                        </Badge>
                                      </div>
                                    );
                                  }
                                  if (col.id === "sku") {
                                    return (
                                      <div key={col.id} className="w-32 px-2 text-xs text-muted-foreground font-mono">
                                        {product.sku}
                                      </div>
                                    );
                                  }
                                  if (col.id === "quantity") {
                                    return (
                                      <div key={col.id} className="w-32 px-2 text-right text-sm font-mono">
                                        {product.stockLevel} <span className="text-xs text-muted-foreground">EA</span>
                                      </div>
                                    );
                                  }
                                  if (col.id === "price") {
                                    return (
                                      <div key={col.id} className="w-32 px-2 text-right text-sm font-medium">
                                        ${product.price.toFixed(2)}
                                      </div>
                                    );
                                  }
                                  return null;
                                })}
                            </div>
                        ))
                    )}
                </div>
            </ScrollArea>
            
            {/* Footer / Pagination */}
            <div className="border-t px-4 py-2 bg-background text-xs text-muted-foreground flex items-center justify-between shrink-0">
                <span>{filteredProducts.length} items</span>
                {selectedItems.length > 0 && <span>{selectedItems.length} selected</span>}
            </div>
        </div>

        {/* Detail View (Split Panel) */}
        {selectedId && selectedProduct && (
            <div className="flex-1 flex flex-col bg-background shadow-xl z-20 animate-in slide-in-from-right-96 duration-300 h-full absolute right-0 top-0 bottom-0 w-full lg:static lg:w-auto lg:relative lg:translate-x-0">
                {/* Detail Header */}
                <div className="h-14 border-b flex items-center justify-between px-4 lg:px-6 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleCloseDetail}>
                            <ArrowLeft className="h-4 w-4 lg:hidden" />
                            <X className="h-4 w-4 hidden lg:block" />
                        </Button>
                        <Separator orientation="vertical" className="h-4" />
                        <span className="text-sm font-medium text-muted-foreground">Product Details</span>
                    </div>
                    
                    <div className="flex items-center gap-1 lg:gap-2">
                         <Button variant="ghost" size="sm" className="h-8 text-destructive hover:text-destructive hover:bg-destructive/10 hidden sm:flex">
                            Deactivate
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground sm:hidden">
                             <MoreHorizontal className="h-4 w-4" />
                        </Button>
                        <div className="hidden sm:flex items-center gap-2">
                            <Button variant="ghost" size="sm" className="h-8 text-muted-foreground">
                                Attachments
                            </Button>
                            <Button variant="ghost" size="sm" className="h-8 text-muted-foreground">
                                Copy
                            </Button>
                            <Button variant="ghost" size="sm" className="h-8 text-muted-foreground">
                                Print labels
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Detail Content */}
                <ScrollArea className="flex-1 w-full">
                    <div className="p-4 lg:p-8 max-w-4xl mx-auto">
                        <div className="flex flex-col md:flex-row items-start gap-6 lg:gap-8 mb-8">
                            <div className="h-48 w-48 mx-auto md:mx-0 rounded-lg border bg-muted/10 flex items-center justify-center shrink-0 overflow-hidden relative group">
                                <img src={selectedProduct.image} alt={selectedProduct.name} className="h-full w-full object-cover" />
                                <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-1.5 py-0.5 rounded-sm">1</div>
                            </div>
                            
                            <div className="flex-1 min-w-0 space-y-6 w-full">
                                <div>
                                    <h1 className="text-xl lg:text-2xl font-bold text-foreground mb-2">{selectedProduct.name}</h1>
                                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                                        <span className="font-mono">SKU: {selectedProduct.sku}</span>
                                        <Badge variant="outline">{selectedProduct.category}</Badge>
                                    </div>
                                    <p className="text-sm text-muted-foreground max-w-xl leading-relaxed">
                                        {selectedProduct.description || "Designed for rapid movement and high heat, this product is built for professional environments."}
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-4 text-sm">
                                    <div className="flex justify-between py-1 border-b border-dashed border-border/60">
                                        <span className="text-muted-foreground">Brand</span>
                                        <span className="font-medium">Acme Pro</span>
                                    </div>
                                    <div className="flex justify-between py-1 border-b border-dashed border-border/60">
                                        <span className="text-muted-foreground">Country of Origin</span>
                                        <span className="font-medium">USA</span>
                                    </div>
                                    <div className="flex justify-between py-1 border-b border-dashed border-border/60">
                                        <span className="text-muted-foreground">Color</span>
                                        <span className="font-medium">Standard</span>
                                    </div>
                                    <div className="flex justify-between py-1 border-b border-dashed border-border/60">
                                        <span className="text-muted-foreground">Material</span>
                                        <span className="font-medium">Industrial Grade</span>
                                    </div>
                                    <div className="flex justify-between py-1 border-b border-dashed border-border/60">
                                        <span className="text-muted-foreground">Unit</span>
                                        <span className="font-medium">Each</span>
                                    </div>
                                    <div className="flex justify-between py-1 border-b border-dashed border-border/60">
                                        <span className="text-muted-foreground">Warranty</span>
                                        <span className="font-medium">2 Years</span>
                                    </div>
                                </div>
                                
                                <Button variant="link" className="px-0 h-auto text-primary text-xs">
                                    <Settings2 className="h-3 w-3 mr-1" /> Manage attributes
                                </Button>
                            </div>
                        </div>

                        <Tabs defaultValue="overview" className="w-full">
                            <div className="border-b mb-6 overflow-x-auto">
                                <TabsList className="bg-transparent p-0 h-auto gap-6 w-full justify-start">
                                    <TabsTrigger value="overview" className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full px-4 py-1.5 h-auto border border-transparent data-[state=active]:shadow-none text-muted-foreground whitespace-nowrap">Overview</TabsTrigger>
                                    <TabsTrigger value="vendors" className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full px-4 py-1.5 h-auto border border-transparent data-[state=active]:shadow-none text-muted-foreground whitespace-nowrap">Product vendors</TabsTrigger>
                                    <TabsTrigger value="orders" className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full px-4 py-1.5 h-auto border border-transparent data-[state=active]:shadow-none text-muted-foreground whitespace-nowrap">Order history</TabsTrigger>
                                    <TabsTrigger value="movements" className="bg-transparent data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full px-4 py-1.5 h-auto border border-transparent data-[state=active]:shadow-none text-muted-foreground whitespace-nowrap">Movement history</TabsTrigger>
                                </TabsList>
                            </div>

                            <TabsContent value="overview" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Card className="bg-blue-600 text-white border-none shadow-lg relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-4 opacity-10">
                                            <Package className="h-32 w-32" />
                                        </div>
                                        <CardHeader className="pb-2">
                                            <CardTitle className="text-sm font-medium text-blue-100">Quantity on hand</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="text-4xl font-bold mb-1">{selectedProduct.stockLevel}</div>
                                            <div className="text-sm text-blue-100">EA</div>
                                        </CardContent>
                                        <div className="bg-blue-700 p-3 text-xs flex justify-between items-center">
                                            <span>Available: {Math.floor(selectedProduct.stockLevel * 0.9)}</span>
                                            <span>Committed: {Math.ceil(selectedProduct.stockLevel * 0.1)}</span>
                                        </div>
                                    </Card>

                                    <Card>
                                        <CardHeader className="pb-2 flex flex-row items-center justify-between">
                                            <CardTitle className="text-sm font-medium text-muted-foreground">Pricing & Cost</CardTitle>
                                            <Switch id="advanced-pricing" size="sm" />
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <div className="flex justify-between items-baseline">
                                                <span className="text-sm">Normal Price</span>
                                                <span className="text-2xl font-bold">${selectedProduct.price.toFixed(2)}</span>
                                            </div>
                                            <Separator />
                                            <div className="flex justify-between items-baseline">
                                                <span className="text-sm text-muted-foreground">Cost</span>
                                                <span className="font-medium">${(selectedProduct.price * 0.6).toFixed(2)}</span>
                                            </div>
                                            <div className="flex justify-between items-baseline">
                                                <span className="text-sm text-muted-foreground">Margin</span>
                                                <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">40%</span>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>

                                <div className="bg-muted/30 rounded-lg p-6 border">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="font-medium">Location Breakdown</h3>
                                        <Button variant="outline" size="sm" className="h-7 text-xs">Manage Locations</Button>
                                    </div>
                                    <div className="space-y-3">
                                        {[
                                            { loc: "Main Warehouse > Zone A > Shelf 4", qty: Math.floor(selectedProduct.stockLevel * 0.6) },
                                            { loc: "Main Warehouse > Zone B > Bulk", qty: Math.floor(selectedProduct.stockLevel * 0.4) }
                                        ].map((loc, i) => (
                                            <div key={i} className="flex items-center justify-between bg-background p-3 rounded border text-sm">
                                                <div className="flex items-center gap-2">
                                                    <MapPin className="h-4 w-4 text-muted-foreground" />
                                                    <span className="truncate max-w-[200px] sm:max-w-none">{loc.loc}</span>
                                                </div>
                                                <div className="font-mono font-medium">{loc.qty} EA</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </TabsContent>

                            <TabsContent value="movements">
                                <div className="rounded-md border overflow-hidden">
                                    <div className="overflow-x-auto">
                                        <div className="bg-muted/30 px-4 py-2 text-xs font-medium text-muted-foreground grid grid-cols-12 gap-4">
                                            <div className="col-span-2">Date</div>
                                            <div className="col-span-2">Type</div>
                                            <div className="col-span-4">Reference</div>
                                            <div className="col-span-2 text-right">Qty</div>
                                            <div className="col-span-2 text-right">Balance</div>
                                        </div>
                                    </div>
                                    <div className="divide-y">
                                        {[1, 2, 3, 4, 5].map((_, i) => (
                                            <div key={i} className="px-4 py-3 text-sm space-y-2 sm:space-y-0 sm:grid sm:grid-cols-12 sm:gap-4 sm:items-center hover:bg-muted/10">
                                                <div className="flex justify-between sm:col-span-2">
                                                    <span className="sm:hidden text-muted-foreground text-xs font-medium">Date</span>
                                                    <span className="text-muted-foreground text-xs">Oct {24 - i}, 2025</span>
                                                </div>
                                                <div className="flex justify-between sm:col-span-2">
                                                    <span className="sm:hidden text-muted-foreground text-xs font-medium">Type</span>
                                                    <Badge variant="outline" className="font-normal text-xs">
                                                        {i % 2 === 0 ? "Sales Order" : "Purchase Order"}
                                                    </Badge>
                                                </div>
                                                <div className="flex justify-between sm:col-span-4">
                                                    <span className="sm:hidden text-muted-foreground text-xs font-medium">Ref</span>
                                                    <span className="text-blue-600 hover:underline cursor-pointer truncate">
                                                        {i % 2 === 0 ? `SO-00493${i}` : `PO-00129${i}`}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between sm:col-span-2">
                                                    <span className="sm:hidden text-muted-foreground text-xs font-medium">Qty</span>
                                                    <div className={cn("font-mono", i % 2 === 0 ? "text-red-600" : "text-emerald-600")}>
                                                        {i % 2 === 0 ? "-" : "+"}{Math.floor(Math.random() * 20) + 1}
                                                    </div>
                                                </div>
                                                <div className="flex justify-between sm:col-span-2">
                                                    <span className="sm:hidden text-muted-foreground text-xs font-medium">Balance</span>
                                                    <div className="font-mono text-muted-foreground">
                                                        {selectedProduct.stockLevel - (i * 5)}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </TabsContent>
                        </Tabs>
                    </div>
                </ScrollArea>
            </div>
        )}
      </div>
    </div>
  );
}

// Helper component for the switch since it wasn't imported from shadcn
function Switch({ id, size }: { id: string, size?: "sm" | "default" }) {
    return (
        <button className={cn("w-9 h-5 bg-muted-foreground/30 rounded-full relative transition-colors hover:bg-muted-foreground/40", size === "sm" && "w-7 h-4")}>
            <div className={cn("absolute left-0.5 top-0.5 bg-white rounded-full shadow-sm transition-transform", size === "sm" ? "w-3 h-3" : "w-4 h-4")} />
        </button>
    )
}

function Label({ htmlFor, className, children }: any) {
    return <label htmlFor={htmlFor} className={className}>{children}</label>
}
