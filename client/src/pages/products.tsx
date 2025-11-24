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

export default function ProductsPage() {
    const [location, setLocation] = useLocation();
    const [match, params] = useRoute("/dashboard/warehouse/products/:id");
    const selectedId = match ? params?.id : null;

    const [searchQuery, setSearchQuery] = useState("");
    const [selectedLocation, setSelectedLocation] = useState("");
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [quantityRange, setQuantityRange] = useState<{min: number; max: number} | null>(null);
    const [selectedItems, setSelectedItems] = useState<string[]>([]);
    
    const [columns, setColumns] = useState([
        { id: "product", label: "Product", visible: true },
        { id: "category", label: "Category", visible: true },
        { id: "sku", label: "SKU", visible: true },
        { id: "quantity", label: "Quantity on hand", visible: true },
        { id: "price", label: "Price", visible: true },
    ]);
    const [showColumnManager, setShowColumnManager] = useState(false);
    const [draggedColumn, setDraggedColumn] = useState<string | null>(null);
    
    const availableFilters = [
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
        setSelectedLocation("");
        setSelectedCategories([]);
        setQuantityRange(null);
        const url = new URL(window.location.href);
        url.search = "";
        window.history.replaceState({}, "", url.toString());
    };

    const toggleSelection = (id: string, e: any) => {
        if (selectedItems.includes(id)) {
            setSelectedItems(selectedItems.filter(i => i !== id));
        } else {
            setSelectedItems([...selectedItems, id]);
        }
    };

    const handleRowClick = (id: string) => {
        const currentSearch = window.location.search;
        setLocation(`/dashboard/warehouse/products/${id}${currentSearch}`);
    };

    const handleCloseDetail = () => {
        const currentSearch = window.location.search;
        setLocation(`/dashboard/warehouse/products${currentSearch}`);
    };

    const locations = ["All Warehouses", "Main Warehouse", "Branch A", "Branch B"];

    return (
      <div className="flex flex-col h-[calc(100vh-4rem)] -m-6">
          {/* Breadcrumb */}
          <div className="bg-background border-b px-6 py-2 flex items-center text-sm text-muted-foreground shrink-0 h-9">
            <Link href="/dashboard/warehouse/products">
              <a className="hover:text-foreground cursor-pointer transition-colors">Products</a>
            </Link>
            {selectedId && selectedProduct && (
              <>
                <span className="mx-2 text-muted-foreground/50">/</span>
                <span className="text-foreground font-medium truncate">{selectedProduct.name}</span>
              </>
            )}
          </div>

          {/* Search and Toolbar */}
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
                          Filters
                      </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="start">
                      <DropdownMenuLabel className="text-xs uppercase font-semibold">Available Filters</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      {availableFilters.map(f => (
                          <DropdownMenuItem 
                              key={f.id}
                              onSelect={(e) => e.preventDefault()}
                              onClick={() => setVisibleFilters(v => v.includes(f.id) ? v.filter(x => x !== f.id) : [...v, f.id])}
                              className="cursor-pointer"
                          >
                              <Checkbox 
                                  checked={visibleFilters.includes(f.id)}
                                  className="mr-2"
                              />
                              {f.label}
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

          {/* Active Filters */}
          <div className="bg-background border-b px-4 py-2 flex flex-wrap items-center gap-2 shrink-0">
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
                              <DropdownMenuItem key={loc} onSelect={(e) => e.preventDefault()} onClick={() => updateLocation(selectedLocation === loc ? "" : loc)}>
                                  <Checkbox checked={selectedLocation === loc} className="mr-2" />
                                  {loc}
                              </DropdownMenuItem>
                          ))}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-xs justify-center text-muted-foreground" onClick={() => updateLocation("")}>
                              Clear Filter
                          </DropdownMenuItem>
                      </DropdownMenuContent>
                  </DropdownMenu>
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
                  <Popover>
                      <PopoverTrigger asChild>
                          <Button variant="ghost" size="sm" className={cn("h-9 font-normal", quantityRange ? "text-primary bg-primary/10" : "text-muted-foreground")}>
                              <Hash className="h-3.5 w-3.5 mr-2 text-muted-foreground/70" />
                              Quantity
                              <ChevronDown className="h-3 w-3 ml-1 opacity-50" />
                          </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-56" align="start">
                          <div className="space-y-4">
                              <div className="text-sm font-medium">Quantity Range</div>
                              <div className="space-y-2">
                                  <div>
                                      <label className="text-xs text-muted-foreground">Min</label>
                                      <Input 
                                          type="number" 
                                          placeholder="0"
                                          value={quantityRange?.min || ""}
                                          onChange={(e) => updateQuantityRange(parseInt(e.target.value) || 0, quantityRange?.max || 9999)}
                                          className="h-8 text-sm"
                                      />
                                  </div>
                                  <div>
                                      <label className="text-xs text-muted-foreground">Max</label>
                                      <Input 
                                          type="number" 
                                          placeholder="9999"
                                          value={quantityRange?.max || ""}
                                          onChange={(e) => updateQuantityRange(quantityRange?.min || 0, parseInt(e.target.value) || 9999)}
                                          className="h-8 text-sm"
                                      />
                                  </div>
                              </div>
                              <Button 
                                  variant="outline" 
                                  size="sm" 
                                  className="w-full h-8 text-xs"
                                  onClick={() => updateQuantityRange(0, 0)}
                              >
                                  Clear
                              </Button>
                          </div>
                      </PopoverContent>
                  </Popover>
              )}
          </div>

          {/* List Container */}
          <div className="flex flex-1 overflow-hidden relative bg-background">
              {/* Table */}
              <div className="flex flex-col flex-1 overflow-hidden">
                  {/* Header */}
                  <div className="flex items-center px-4 py-2 border-b bg-muted/30 text-xs font-medium text-muted-foreground sticky top-0 z-10 h-9">
                      {!selectedId && (
                          <div className="w-8 flex justify-center shrink-0">
                              <Checkbox 
                                  checked={selectedItems.length === filteredProducts.length && filteredProducts.length > 0}
                                  onCheckedChange={(checked) => {
                                      if (checked) {
                                          setSelectedItems(filteredProducts.map(p => p.id));
                                      } else {
                                          setSelectedItems([]);
                                      }
                                  }}
                              />
                          </div>
                      )}
                      {columns.filter(c => c.visible).map((col) => {
                          if (col.id === "product" || col.id === "category") {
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
                  
                  {/* Footer */}
                  <div className="border-t px-4 py-2 bg-background text-xs text-muted-foreground flex items-center justify-between shrink-0">
                      <span>{filteredProducts.length} items</span>
                      {selectedItems.length > 0 && <span>{selectedItems.length} selected</span>}
                  </div>
              </div>
          </div>

          {/* Detail Panel - Outside flex container, fixed overlay */}
          {selectedId && selectedProduct && (
              <div className="fixed inset-0 lg:static lg:flex-1 bg-background border-l z-40 flex flex-col overflow-hidden detail-panel-animate lg:detail-panel-none"
                   style={{
                       top: 'auto',
                       bottom: 0,
                       left: 0,
                       right: 0,
                       height: '100%',
                   }}>
                  <div className="h-14 border-b flex items-center justify-between px-4 lg:px-6 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
                      <div className="flex items-center gap-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleCloseDetail}>
                              <ArrowLeft className="h-4 w-4 lg:hidden" />
                              <X className="h-4 w-4 hidden lg:block" />
                          </Button>
                          <Separator orientation="vertical" className="h-4" />
                          <span className="text-sm font-medium text-muted-foreground">Product Details</span>
                      </div>
                  </div>

                  <ScrollArea className="flex-1 w-full">
                      <div className="p-4 lg:p-8 max-w-4xl mx-auto">
                          <div className="flex flex-col md:flex-row items-start gap-6 lg:gap-8 mb-8">
                              <div className="h-48 w-48 mx-auto md:mx-0 rounded-lg border bg-muted/10 flex items-center justify-center shrink-0 overflow-hidden relative group">
                                  <img src={selectedProduct.image} alt={selectedProduct.name} className="h-full w-full object-cover" />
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
                                          <span className="text-muted-foreground">Stock Level</span>
                                          <span className="font-medium">{selectedProduct.stockLevel} EA</span>
                                      </div>
                                      <div className="flex justify-between py-1 border-b border-dashed border-border/60">
                                          <span className="text-muted-foreground">Price</span>
                                          <span className="font-medium">${selectedProduct.price.toFixed(2)}</span>
                                      </div>
                                      <div className="flex justify-between py-1 border-b border-dashed border-border/60">
                                          <span className="text-muted-foreground">Status</span>
                                          <span className="font-medium">{selectedProduct.status}</span>
                                      </div>
                                  </div>
                              </div>
                          </div>
                      </div>
                  </ScrollArea>
              </div>
          )}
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
