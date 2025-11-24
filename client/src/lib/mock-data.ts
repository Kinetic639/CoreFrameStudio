import { 
  Package, 
  AlertTriangle, 
  ArrowRightLeft, 
  ClipboardCheck, 
  TrendingUp, 
  TrendingDown,
  CheckCircle2,
  Clock,
  XCircle,
  AlertCircle
} from "lucide-react";

// Import stock images
import imgBearing from "@assets/stock_images/industrial_bearing_p_566c09e1.jpg";
import imgDrill from "@assets/stock_images/cordless_power_drill_5df53ced.jpg";
import imgHelmet from "@assets/stock_images/safety_helmet_yellow_a2f35b26.jpg";
import imgGeneric from "@assets/stock_images/cardboard_boxes_on_w_83facbf0.jpg";

export type Product = {
  id: string;
  name: string;
  sku: string;
  category: string;
  supplier: string;
  stockLevel: number;
  reorderPoint: number;
  price: number;
  status: "Active" | "Inactive" | "Discontinued";
  image: string;
  tags: string[];
  description?: string;
  lastUpdated: string;
};

export const categories = [
  { id: "bearings", label: "Bearings", count: 12 },
  { id: "electronics", label: "Electronics", count: 8 },
  { id: "hand-tools", label: "Hand Tools", count: 15 },
  { id: "safety", label: "Safety Equipment", count: 6 },
  { id: "fasteners", label: "Fasteners", count: 23 },
];

export const suppliers = [
  { id: "sup-1", label: "Industrial Supplies Co.", count: 18 },
  { id: "sup-2", label: "Tech Components Ltd", count: 12 },
  { id: "sup-3", label: "Premier Manufacturing", count: 9 },
  { id: "sup-4", label: "Global Parts Inc", count: 15 },
];

// Generate 60 products
export const products: Product[] = [
  {
    id: "p-1",
    name: "Industrial Ball Bearing 6203ZZ",
    sku: "BRG-6203ZZ-001",
    category: "Bearings",
    supplier: "Industrial Supplies Co.",
    stockLevel: 245,
    reorderPoint: 50,
    price: 18.50,
    status: "Active",
    image: imgBearing,
    tags: ["Fast Moving", "Bulk"],
    lastUpdated: "2024-03-10T14:30:00Z",
    description: "High-quality deep groove ball bearing with double metal shields. Suitable for high-speed applications."
  },
  {
    id: "p-2",
    name: "Cordless Drill Kit 18V",
    sku: "DRL-18V-KIT",
    category: "Hand Tools",
    supplier: "Global Parts Inc",
    stockLevel: 12,
    reorderPoint: 15,
    price: 189.50,
    status: "Active",
    image: imgDrill,
    tags: ["High Value"],
    lastUpdated: "2024-03-12T09:15:00Z",
    description: "Professional grade 18V cordless drill driver with 2 batteries and charger."
  },
  {
    id: "p-3",
    name: "Safety Helmet - Yellow",
    sku: "SGG-YEL-100",
    category: "Safety Equipment",
    supplier: "Premier Manufacturing",
    stockLevel: 45,
    reorderPoint: 20,
    price: 24.99,
    status: "Active",
    image: imgHelmet,
    tags: ["Safety"],
    lastUpdated: "2024-03-08T11:00:00Z",
    description: "ANSI certified construction safety helmet with adjustable suspension."
  },
  {
    id: "p-4",
    name: "Hex Bolt M8x40 - Box of 100",
    sku: "FST-M8-40-BX",
    category: "Fasteners",
    supplier: "Tech Components Ltd",
    stockLevel: 850,
    reorderPoint: 200,
    price: 12.75,
    status: "Active",
    image: imgGeneric,
    tags: ["Bulk"],
    lastUpdated: "2024-03-15T16:45:00Z",
    description: "Zinc plated steel hex bolts, grade 8.8."
  },
  // Generate more realistic variations
  ...Array.from({ length: 56 }).map((_, i) => {
    const cats = ["Bearings", "Electronics", "Hand Tools", "Safety Equipment", "Fasteners"];
    const cat = cats[i % cats.length];
    const sups = ["Industrial Supplies Co.", "Tech Components Ltd", "Premier Manufacturing", "Global Parts Inc"];
    const sup = sups[i % sups.length];
    
    let img = imgGeneric;
    if (cat === "Bearings") img = imgBearing;
    if (cat === "Hand Tools") img = imgDrill;
    if (cat === "Safety Equipment") img = imgHelmet;

    const stock = Math.floor(Math.random() * 500);
    const price = Math.floor(Math.random() * 300) + 5;
    
    return {
      id: `p-${i + 5}`,
      name: `${cat} Item - Type ${String.fromCharCode(65 + (i % 5))}${i}`,
      sku: `${cat.substring(0, 3).toUpperCase()}-${1000 + i}`,
      category: cat,
      supplier: sup,
      stockLevel: stock,
      reorderPoint: Math.floor(Math.random() * 50) + 10,
      price: parseFloat(price.toFixed(2)),
      status: stock === 0 ? "Inactive" : "Active",
      image: img,
      tags: i % 3 === 0 ? ["Bulk"] : [],
      lastUpdated: new Date().toISOString()
    } as Product;
  })
];

export const metrics = [
  {
    id: "stock-value",
    label: "Total Stock Value",
    value: "$247,850",
    trend: "+5.2% from last month",
    trendUp: true,
    icon: Package,
    color: "text-blue-600"
  },
  {
    id: "low-stock",
    label: "Low Stock Items",
    value: "12",
    trend: "Requires attention",
    trendUp: false, // warning
    icon: AlertTriangle,
    color: "text-orange-500"
  },
  {
    id: "pending-movements",
    label: "Pending Movements",
    value: "8",
    trend: "Awaiting approval",
    trendUp: true, // neutral/info
    icon: ArrowRightLeft,
    color: "text-purple-600"
  },
  {
    id: "active-audits",
    label: "Active Audits",
    value: "2",
    trend: "In progress",
    trendUp: true,
    icon: ClipboardCheck,
    color: "text-emerald-600"
  }
];

export const recentActivity = [
  {
    id: 1,
    title: "Receipt from PO-2024-0143 completed",
    detail: "150 units received",
    time: "2 hours ago",
    user: "Sarah Johnson",
    icon: CheckCircle2,
    color: "text-green-500"
  },
  {
    id: 2,
    title: "Transfer from A-12 to B-05 approved",
    detail: "Moved to picking zone",
    time: "3 hours ago",
    user: "Mike Davis",
    icon: ArrowRightLeft,
    color: "text-blue-500"
  },
  {
    id: 3,
    title: "Product stock adjusted",
    detail: "Industrial Bearing 608Z - Count correction",
    time: "5 hours ago",
    user: "John Smith",
    icon: ClipboardCheck,
    color: "text-orange-500"
  },
  {
    id: 4,
    title: "New supplier added",
    detail: "Tech Components Ltd",
    time: "Yesterday",
    user: "John Smith",
    icon: Package,
    color: "text-indigo-500"
  },
  {
    id: 5,
    title: "Audit started",
    detail: "Monthly Count - Zone A",
    time: "Yesterday",
    user: "Lisa Anderson",
    icon: Clock,
    color: "text-purple-500"
  }
];

export const alerts = [
  {
    id: 1,
    type: "critical",
    message: "12 products are out of stock",
    action: "View Products"
  },
  {
    id: 2,
    type: "warning",
    message: "5 movements pending approval for >24 hours",
    action: "Review Now"
  },
  {
    id: 3,
    type: "info",
    message: "Audit 'Zone B' due tomorrow",
    action: "View Details"
  },
  {
    id: 4,
    type: "warning",
    message: "Low stock alert: 8 products below reorder point",
    action: "Generate Orders"
  }
];

export type BusinessAccount = {
  id: string;
  name: string;
  partnerType: "client" | "vendor";
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  status: "Active" | "Inactive" | "Suspended";
  creditLimit?: number;
  paymentTerms?: string;
  taxId?: string;
  website?: string;
  industry?: string;
  lastUpdated: string;
};

export type Contact = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  title?: string;
  company?: string;
  scope: "private" | "public";
  createdBy?: string;
  notes?: string;
  lastUpdated: string;
};

const clientCompanies = [
  "Acme Manufacturing",
  "Global Industries",
  "Tech Solutions Inc",
  "Premier Distributors",
  "Advanced Supply Co",
  "Dynamic Traders Ltd",
  "Future Commerce",
  "Elite Enterprise",
  "Quantum Logistics",
  "Apex Holdings"
];

const vendorCompanies = [
  "Industrial Supplies Co",
  "Tech Components Ltd",
  "Premier Manufacturing",
  "Global Parts Inc",
  "Advanced Logistics",
  "Supply Chain Masters",
  "Distribution Hub",
  "Commerce Partners",
  "Trade Solutions",
  "Wholesale Direct"
];

export const businessAccounts: BusinessAccount[] = [
  ...clientCompanies.map((name, i) => ({
    id: `client-${i + 1}`,
    name,
    partnerType: "client" as const,
    email: `contact@${name.toLowerCase().replace(/\s+/g, '')}.com`,
    phone: `+1-${Math.floor(Math.random() * 9000000000) + 1000000000}`,
    address: `${Math.floor(Math.random() * 9999) + 1} Business Street`,
    city: ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix"][i % 5],
    country: "USA",
    status: i % 10 === 0 ? "Inactive" : "Active",
    creditLimit: Math.floor(Math.random() * 500000) + 50000,
    paymentTerms: ["Net 30", "Net 60", "Net 90"][i % 3],
    website: `www.${name.toLowerCase().replace(/\s+/g, '')}.com`,
    industry: ["Manufacturing", "Distribution", "Retail", "Technology"][i % 4],
    lastUpdated: new Date().toISOString()
  })),
  ...vendorCompanies.map((name, i) => ({
    id: `vendor-${i + 1}`,
    name,
    partnerType: "vendor" as const,
    email: `sales@${name.toLowerCase().replace(/\s+/g, '')}.com`,
    phone: `+1-${Math.floor(Math.random() * 9000000000) + 1000000000}`,
    address: `${Math.floor(Math.random() * 9999) + 1} Industrial Avenue`,
    city: ["Newark", "Chicago", "Dallas", "Los Angeles", "Seattle"][i % 5],
    country: "USA",
    status: i % 8 === 0 ? "Suspended" : "Active",
    paymentTerms: ["Net 45", "Net 60", "COD"][i % 3],
    taxId: `XX-${Math.floor(Math.random() * 99999999)}`,
    website: `www.${name.toLowerCase().replace(/\s+/g, '')}.com`,
    industry: ["Manufacturing", "Distribution", "Components", "Logistics"][i % 4],
    lastUpdated: new Date().toISOString()
  }))
];

export const contacts: Contact[] = [
  { id: "c-1", firstName: "John", lastName: "Anderson", email: "john.anderson@email.com", phone: "+1-5551234567", title: "Manager", company: "Acme Manufacturing", scope: "public", lastUpdated: new Date().toISOString() },
  { id: "c-2", firstName: "Sarah", lastName: "Johnson", email: "sarah.j@email.com", phone: "+1-5552345678", title: "Director", company: "Global Industries", scope: "public", lastUpdated: new Date().toISOString() },
  { id: "c-3", firstName: "Michael", lastName: "Chen", email: "m.chen@personal.com", phone: "+1-5553456789", title: "Consultant", scope: "private", lastUpdated: new Date().toISOString() },
  { id: "c-4", firstName: "Emma", lastName: "Wilson", email: "emma.wilson@company.com", phone: "+1-5554567890", title: "Account Manager", company: "Tech Solutions Inc", scope: "public", lastUpdated: new Date().toISOString() },
  { id: "c-5", firstName: "David", lastName: "Martinez", email: "d.martinez@email.com", phone: "+1-5555678901", title: "Sales Lead", company: "Premier Distributors", scope: "public", lastUpdated: new Date().toISOString() },
  ...Array.from({ length: 15 }).map((_, i) => ({
    id: `c-${i + 6}`,
    firstName: ["Alice", "Bob", "Carol", "Dennis", "Eve", "Frank"][i % 6],
    lastName: ["Brown", "Davis", "Garcia", "Lee", "Harris", "Martin"][Math.floor(i / 6) % 6],
    email: `contact${i}@email.com`,
    phone: `+1-555${String(Math.floor(Math.random() * 9000000) + 1000000).padStart(7, '0')}`,
    title: ["Manager", "Director", "Coordinator", "Specialist"][i % 4],
    company: i % 2 === 0 ? clientCompanies[i % clientCompanies.length] : undefined,
    scope: i % 3 === 0 ? "private" : "public",
    lastUpdated: new Date().toISOString()
  }))
];
