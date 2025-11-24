import React from "react";
import { useRoute, Link } from "wouter";
import { products } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ArrowLeft, 
  Edit, 
  MoreHorizontal, 
  Printer, 
  Share2, 
  Package, 
  Box, 
  MapPin,
  History,
  BarChart3
} from "lucide-react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function ProductDetailPage() {
  const [match, params] = useRoute("/warehouse/products/:id");
  const product = products.find(p => p.id === params?.id);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <h2 className="text-xl font-bold">Product not found</h2>
        <Link href="/warehouse/products">
          <Button variant="link">Return to products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Breadcrumb / Back Nav */}
      <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
        <Link href="/warehouse/products">
          <a className="flex items-center gap-1 hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to Products
          </a>
        </Link>
      </div>

      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div className="flex items-start gap-6">
          <div className="h-32 w-32 rounded-lg border bg-white overflow-hidden shrink-0 shadow-sm">
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight">{product.name}</h1>
              <Badge variant={product.status === "Active" ? "default" : "secondary"}>
                {product.status}
              </Badge>
            </div>
            <div className="flex items-center gap-4 text-muted-foreground">
              <span className="font-mono bg-muted px-2 py-0.5 rounded text-sm text-foreground">{product.sku}</span>
              <span>{product.category}</span>
              <span>•</span>
              <span>{product.supplier}</span>
            </div>
            <p className="max-w-2xl text-muted-foreground">{product.description}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Printer className="h-4 w-4 mr-2" /> Print Label
          </Button>
          <Button variant="outline" size="sm">
            <Share2 className="h-4 w-4 mr-2" /> Share
          </Button>
          <Button className="bg-primary text-primary-foreground">
            <Edit className="h-4 w-4 mr-2" /> Edit Product
          </Button>
        </div>
      </div>

      <Separator />

      {/* Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="inventory">Inventory & Stock</TabsTrigger>
          <TabsTrigger value="movements">Movement History</TabsTrigger>
          <TabsTrigger value="purchasing">Purchasing</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Key Metrics */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="text-lg">Stock Status</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-3 gap-8">
                <div className="space-y-1">
                  <span className="text-sm text-muted-foreground">Total Stock</span>
                  <div className="text-3xl font-bold text-foreground flex items-baseline gap-2">
                    {product.stockLevel} <span className="text-sm font-normal text-muted-foreground">units</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-sm text-muted-foreground">Available</span>
                  <div className="text-3xl font-bold text-emerald-600 flex items-baseline gap-2">
                    {Math.floor(product.stockLevel * 0.9)} <span className="text-sm font-normal text-muted-foreground">units</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-sm text-muted-foreground">Committed</span>
                  <div className="text-3xl font-bold text-blue-600 flex items-baseline gap-2">
                    {Math.ceil(product.stockLevel * 0.1)} <span className="text-sm font-normal text-muted-foreground">units</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Pricing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Sales Price</span>
                  <span className="text-xl font-bold">${product.price.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Cost Price</span>
                  <span className="text-base font-medium">${(product.price * 0.65).toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Margin</span>
                  <Badge variant="outline" className="text-emerald-600 border-emerald-200 bg-emerald-50">35%</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Location Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { loc: "Zone A - Shelf 4 - Bin 12", qty: Math.floor(product.stockLevel * 0.6), type: "Pick Face" },
                    { loc: "Zone B - Bulk Storage", qty: Math.floor(product.stockLevel * 0.3), type: "Bulk" },
                    { loc: "Receiving Area", qty: Math.floor(product.stockLevel * 0.1), type: "In-Transit" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-lg border bg-muted/20">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-background rounded-full border">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div>
                          <div className="font-medium text-sm">{item.loc}</div>
                          <div className="text-xs text-muted-foreground">{item.type}</div>
                        </div>
                      </div>
                      <div className="font-bold font-mono">{item.qty}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Movements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { type: "OUT", desc: "Sales Order #SO-4921", qty: -5, time: "2 hours ago" },
                    { type: "IN", desc: "Purchase Order #PO-1023", qty: +50, time: "Yesterday" },
                    { type: "OUT", desc: "Sales Order #SO-4915", qty: -12, time: "2 days ago" },
                  ].map((move, i) => (
                    <div key={i} className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0">
                      <div className="flex items-center gap-3">
                        <Badge variant={move.type === "IN" ? "default" : "secondary"}>{move.type}</Badge>
                        <div>
                          <div className="text-sm font-medium">{move.desc}</div>
                          <div className="text-xs text-muted-foreground">{move.time}</div>
                        </div>
                      </div>
                      <div className={`font-bold font-mono ${move.type === "IN" ? "text-emerald-600" : "text-red-600"}`}>
                        {move.type === "IN" ? "+" : ""}{move.qty}
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="ghost" className="w-full mt-4 text-xs">View All History</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="inventory">
          <div className="p-10 text-center bg-muted/30 rounded-lg border border-dashed">
            <Package className="h-10 w-10 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-medium">Detailed Inventory View</h3>
            <p className="text-muted-foreground text-sm">This tab would show detailed lot tracking and serial numbers.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
