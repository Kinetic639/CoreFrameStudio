import React, { useState, useMemo } from "react";
import { Link } from "wouter";
import { 
  Search, 
  Filter, 
  Plus, 
  LayoutGrid, 
  List as ListIcon, 
  Table as TableIcon,
  MoreHorizontal,
  Download,
  Trash2,
  Edit,
  Copy,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  Check,
  X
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
import { Slider } from "@/components/ui/slider";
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
  products, 
  categories, 
  suppliers, 
  Product 
} from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ProductsPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list" | "table">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSuppliers, setSelectedSuppliers] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  
  const { toast } = useToast();

  // Filter logic
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            p.sku.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(p.category);
      const matchesSupplier = selectedSuppliers.length === 0 || selectedSuppliers.includes(p.supplier);
      const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      
      return matchesSearch && matchesCategory && matchesSupplier && matchesPrice;
    });
  }, [searchQuery, selectedCategories, selectedSuppliers, priceRange]);

  // Pagination
  const itemsPerPage = 25;
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage, 
    currentPage * itemsPerPage
  );

  const toggleSelection = (id: string) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter(i => i !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const handleCreateProduct = () => {
    setIsCreateOpen(false);
    toast({
      title: "Product Created",
      description: "The new product has been added to the catalog (Demo).",
    });
  };

  const StockIndicator = ({ level, reorder }: { level: number, reorder: number }) => {
    const percentage = Math.min(100, (level / (reorder * 3)) * 100);
    let color = "bg-emerald-500";
    if (level === 0) color = "bg-red-500";
    else if (level <= reorder) color = "bg-orange-500";

    return (
      <div className="flex flex-col gap-1 w-24">
        <div className="flex justify-between text-[10px] font-medium text-muted-foreground">
          <span>{level} units</span>
        </div>
        <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full ${color}`} 
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      {/* Page Header */}
      <div className="flex items-center justify-between mb-6 shrink-0">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Products</h1>
          <p className="text-muted-foreground">Manage your product catalog</p>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" /> Create Product
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Product</DialogTitle>
              <DialogDescription>Add a new item to your inventory.</DialogDescription>
            </DialogHeader>
            <Tabs defaultValue="basic" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="basic">Basic Info</TabsTrigger>
                <TabsTrigger value="inventory">Inventory</TabsTrigger>
                <TabsTrigger value="financials">Financials</TabsTrigger>
              </TabsList>
              <TabsContent value="basic" className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Product Name</Label>
                    <Input placeholder="e.g. Industrial Bearing" />
                  </div>
                  <div className="space-y-2">
                    <Label>SKU</Label>
                    <Input placeholder="Auto-generated" disabled />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label>Description</Label>
                    <Input placeholder="Product description..." />
                  </div>
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(c => <SelectItem key={c.id} value={c.id}>{c.label}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="inventory" className="py-4">
                <div className="p-4 border rounded-md bg-muted/20 text-center text-muted-foreground">
                  Inventory settings placeholder
                </div>
              </TabsContent>
              <TabsContent value="financials" className="py-4">
                <div className="p-4 border rounded-md bg-muted/20 text-center text-muted-foreground">
                  Financial settings placeholder
                </div>
              </TabsContent>
            </Tabs>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Cancel</Button>
              <Button onClick={handleCreateProduct}>Create Product</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-1 gap-6 min-h-0">
        {/* Filters Sidebar */}
        <div className="w-60 shrink-0 hidden md:flex flex-col gap-6 border-r pr-6 overflow-y-auto">
          <div className="space-y-1">
            <h3 className="font-semibold text-sm mb-2">Search</h3>
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search..." 
                className="pl-8" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold text-sm">Categories</h3>
            <div className="space-y-2">
              {categories.map(cat => (
                <div key={cat.id} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`cat-${cat.id}`} 
                    checked={selectedCategories.includes(cat.label)}
                    onCheckedChange={(checked) => {
                      if (checked) setSelectedCategories([...selectedCategories, cat.label]);
                      else setSelectedCategories(selectedCategories.filter(c => c !== cat.label));
                    }}
                  />
                  <label 
                    htmlFor={`cat-${cat.id}`} 
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex-1 flex justify-between"
                  >
                    <span>{cat.label}</span>
                    <span className="text-muted-foreground text-xs">{cat.count}</span>
                  </label>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <h3 className="font-semibold text-sm">Price Range</h3>
            <div className="pt-4 px-1">
              <Slider 
                defaultValue={[0, 500]} 
                max={500} 
                step={10} 
                value={priceRange}
                onValueChange={setPriceRange}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}+</span>
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <h3 className="font-semibold text-sm">Suppliers</h3>
            <div className="space-y-2">
              {suppliers.map(sup => (
                <div key={sup.id} className="flex items-center space-x-2">
                  <Checkbox 
                    id={`sup-${sup.id}`}
                    checked={selectedSuppliers.includes(sup.label)}
                    onCheckedChange={(checked) => {
                      if (checked) setSelectedSuppliers([...selectedSuppliers, sup.label]);
                      else setSelectedSuppliers(selectedSuppliers.filter(s => s !== sup.label));
                    }}
                  />
                  <label htmlFor={`sup-${sup.id}`} className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 truncate">
                    {sup.label}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-4 p-1 bg-muted/30 rounded-lg border shrink-0">
            <div className="flex items-center gap-1">
              <Button 
                variant={viewMode === "grid" ? "secondary" : "ghost"} 
                size="sm" 
                className="h-8 w-8 p-0" 
                onClick={() => setViewMode("grid")}
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button 
                variant={viewMode === "list" ? "secondary" : "ghost"} 
                size="sm" 
                className="h-8 w-8 p-0" 
                onClick={() => setViewMode("list")}
              >
                <ListIcon className="h-4 w-4" />
              </Button>
              <Button 
                variant={viewMode === "table" ? "secondary" : "ghost"} 
                size="sm" 
                className="h-8 w-8 p-0" 
                onClick={() => setViewMode("table")}
              >
                <TableIcon className="h-4 w-4" />
              </Button>
              <Separator orientation="vertical" className="h-4 mx-1" />
              <span className="text-xs text-muted-foreground ml-1">
                Showing {currentProducts.length} of {filteredProducts.length} products
              </span>
            </div>

            <div className="flex items-center gap-2">
              {selectedItems.length > 0 && (
                <div className="flex items-center gap-2 mr-2 animate-in fade-in slide-in-from-right-5">
                  <span className="text-xs font-medium">{selectedItems.length} selected</span>
                  <Button variant="outline" size="sm" className="h-7 text-xs gap-1">
                    Bulk Actions <MoreHorizontal className="h-3 w-3" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={() => setSelectedItems([])}>
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              )}
              <Select defaultValue="name">
                <SelectTrigger className="h-8 w-[140px] text-xs">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name (A-Z)</SelectItem>
                  <SelectItem value="price_asc">Price (Low-High)</SelectItem>
                  <SelectItem value="price_desc">Price (High-Low)</SelectItem>
                  <SelectItem value="stock">Stock Level</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Content Area */}
          <ScrollArea className="flex-1">
            {currentProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <div className="bg-muted/50 p-4 rounded-full mb-4">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="font-semibold text-lg">No products found</h3>
                <p className="text-muted-foreground text-sm max-w-xs">
                  Try adjusting your filters or search query to find what you're looking for.
                </p>
                <Button 
                  variant="link" 
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategories([]);
                    setSelectedSuppliers([]);
                    setPriceRange([0, 500]);
                  }}
                >
                  Clear all filters
                </Button>
              </div>
            ) : (
              <>
                {viewMode === "grid" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-4">
                    {currentProducts.map((product) => (
                      <Link key={product.id} href={`/warehouse/products/${product.id}`}>
                        <div className="group relative border rounded-lg bg-card hover:shadow-md transition-all cursor-pointer flex flex-col overflow-hidden h-full">
                          <div className="aspect-square bg-muted/20 relative overflow-hidden">
                            <img 
                              src={product.image} 
                              alt={product.name} 
                              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300" 
                            />
                            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <Button size="icon" variant="secondary" className="h-8 w-8 rounded-full shadow-sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </div>
                            {product.stockLevel <= product.reorderPoint && (
                              <Badge variant="destructive" className="absolute top-2 left-2 shadow-sm">
                                Low Stock
                              </Badge>
                            )}
                          </div>
                          <div className="p-4 flex flex-col flex-1 gap-2">
                            <div>
                              <h3 className="font-semibold text-sm line-clamp-1 group-hover:text-primary transition-colors">
                                {product.name}
                              </h3>
                              <p className="text-xs text-muted-foreground font-mono mt-0.5">{product.sku}</p>
                            </div>
                            
                            <div className="mt-auto pt-2 flex items-center justify-between">
                              <StockIndicator level={product.stockLevel} reorder={product.reorderPoint} />
                              <div className="font-bold text-sm">${product.price.toFixed(2)}</div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                {viewMode === "list" && (
                  <div className="space-y-2 pb-4">
                    {currentProducts.map((product) => (
                      <div 
                        key={product.id} 
                        className="flex items-center gap-4 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors group"
                      >
                        <Checkbox 
                          checked={selectedItems.includes(product.id)}
                          onCheckedChange={() => toggleSelection(product.id)}
                        />
                        <div className="h-10 w-10 rounded bg-muted/20 overflow-hidden shrink-0">
                          <img src={product.image} alt="" className="object-cover w-full h-full" />
                        </div>
                        <div className="flex-1 min-w-0 grid grid-cols-12 gap-4 items-center">
                          <div className="col-span-4">
                            <Link href={`/warehouse/products/${product.id}`}>
                              <h3 className="font-medium text-sm hover:text-primary cursor-pointer truncate">
                                {product.name}
                              </h3>
                            </Link>
                            <p className="text-xs text-muted-foreground font-mono">{product.sku}</p>
                          </div>
                          <div className="col-span-3 text-xs text-muted-foreground truncate">{product.category}</div>
                          <div className="col-span-3">
                            <StockIndicator level={product.stockLevel} reorder={product.reorderPoint} />
                          </div>
                          <div className="col-span-2 text-right font-medium text-sm">${product.price.toFixed(2)}</div>
                        </div>
                        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                {viewMode === "table" && (
                  <div className="border rounded-md overflow-hidden bg-card">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-muted/50 text-xs uppercase text-muted-foreground font-medium border-b">
                        <tr>
                          <th className="p-3 w-10 text-center"><Checkbox /></th>
                          <th className="p-3">Product</th>
                          <th className="p-3">Category</th>
                          <th className="p-3">Supplier</th>
                          <th className="p-3">Stock</th>
                          <th className="p-3 text-right">Price</th>
                          <th className="p-3 w-10"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {currentProducts.map((product) => (
                          <tr key={product.id} className="hover:bg-muted/30 transition-colors group">
                            <td className="p-3 text-center">
                              <Checkbox 
                                checked={selectedItems.includes(product.id)}
                                onCheckedChange={() => toggleSelection(product.id)}
                              />
                            </td>
                            <td className="p-3">
                              <div className="flex items-center gap-3">
                                <div className="h-8 w-8 rounded bg-muted/20 overflow-hidden shrink-0">
                                  <img src={product.image} alt="" className="object-cover w-full h-full" />
                                </div>
                                <div>
                                  <Link href={`/warehouse/products/${product.id}`}>
                                    <div className="font-medium hover:text-primary cursor-pointer">{product.name}</div>
                                  </Link>
                                  <div className="text-[10px] text-muted-foreground font-mono">{product.sku}</div>
                                </div>
                              </div>
                            </td>
                            <td className="p-3 text-muted-foreground">{product.category}</td>
                            <td className="p-3 text-muted-foreground truncate max-w-[150px]">{product.supplier}</td>
                            <td className="p-3">
                              <div className="flex items-center gap-2">
                                <div className={`h-2 w-2 rounded-full ${
                                  product.stockLevel === 0 ? 'bg-red-500' : 
                                  product.stockLevel <= product.reorderPoint ? 'bg-orange-500' : 'bg-emerald-500'
                                }`}/>
                                <span>{product.stockLevel}</span>
                              </div>
                            </td>
                            <td className="p-3 text-right font-mono">${product.price.toFixed(2)}</td>
                            <td className="p-3 text-right">
                              <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100">
                                <MoreHorizontal className="h-3 w-3" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </>
            )}
          </ScrollArea>

          {/* Pagination */}
          <div className="flex items-center justify-between py-4 border-t mt-auto shrink-0">
            <div className="text-xs text-muted-foreground">
              Page {currentPage} of {totalPages}
            </div>
            <div className="flex gap-1">
              <Button 
                variant="outline" 
                size="sm" 
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              >
                Previous
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
