import {
  LayoutDashboard,
  Users,
  LayoutGrid,
  FileText,
  Inbox,
  TrendingUp,
  Wallet,
  HelpCircle,
  Download,
  UserCog,
  Link as LinkIcon,
  Settings,
  Receipt,
  Gift,
  Newspaper,
  Sparkles,
  Scissors,
  ImageIcon,
  Printer,
  Combine,
  Minimize2,
  RefreshCw,
  RotateCw,
  Crop,
  Trash2,
  ArrowUpDown,
  Eye,
  Image as Img,
  Files,
  ImagePlus,
  PenTool,
  Type,
  Droplets,
  Hash,
  FileArchive,
  Scaling,
  SlidersHorizontal,
  Wand2,
  Camera,
  type LucideIcon,
} from "lucide-react";
import type { DemoKey } from "@/components/ToolStage";

export type Badge = "PRO" | "PRM" | "NEW";

export interface Module {
  icon: LucideIcon;
  title: string;
  desc: string;
  badge?: Badge;
  featured?: boolean;
}

export const modules: Module[] = [
  { icon: LayoutDashboard, title: "Dashboard", desc: "Live overview of applications, revenue and customers at a glance." },
  { icon: Users, title: "Customers", desc: "Central customer directory with searchable history and documents." },
  { icon: LayoutGrid, title: "Services", desc: "Configure and manage every government & private service you offer." },
  { icon: FileText, title: "Applications", desc: "Track each application from request to delivery with clear statuses." },
  { icon: Inbox, title: "Inbound Service Tasks", desc: "Manage incoming work assigned to your center, organised neatly." },
  { icon: TrendingUp, title: "Revenue & Expenses", desc: "Full income & expense tracking with profit insights.", badge: "PRO" },
  { icon: Wallet, title: "Wallet", desc: "Manage balance, top-ups and pay-per-use deductions in real time." },
  { icon: HelpCircle, title: "Service Enquiry", desc: "Answer customer service questions and raise queries quickly." },
  { icon: Download, title: "Form Download", desc: "Instant access to a library of government forms, ready to print." },
  { icon: UserCog, title: "Employee Management", desc: "Add staff, set roles & permissions, monitor every counter.", badge: "PRM" },
  { icon: LinkIcon, title: "Important Links", desc: "Quick links to the portals your operators use every day." },
  { icon: Settings, title: "Service Seller Config", desc: "Set your own service pricing, margins and selling rules." },
  { icon: Receipt, title: "Subscription & Billing", desc: "Manage your plan, invoices and renewals in one place." },
  { icon: Gift, title: "Refer & Earn", desc: "Invite other centers and earn rewards for every referral." },
  { icon: Newspaper, title: "News & Updates", desc: "Stay informed with the latest scheme and platform updates.", badge: "NEW" },
  { icon: Sparkles, title: "…and more", desc: "New modules ship regularly. The platform grows with your center.", featured: true },
];

export interface AioTool {
  icon: LucideIcon;
  title: string;
  desc: string;
  demo: DemoKey;
}

export const aioTools: AioTool[] = [
  { icon: Scissors, title: "Card Cutter Tool", desc: "Extract, auto-detect and lay out Aadhaar cards from PDFs or images for professional printing.", demo: "split" },
  { icon: ImageIcon, title: "Image Editor", desc: "A complete browser-based image manipulation suite for everyday edits.", demo: "adjust" },
  { icon: FileText, title: "PDF Editor", desc: "Full-featured PDF management & editing — merge, split, annotate and more.", demo: "merge" },
  { icon: Printer, title: "Photo Printing", desc: "Arrange photos into A4 / photo sheets with auto-alignment for direct printing.", demo: "addimage" },
];

export interface UtilTool {
  icon: LucideIcon;
  title: string;
  desc: string;
  demo: DemoKey;
  ai?: boolean;
}

export const toolTabs: { id: string; label: string; tools: UtilTool[] }[] = [
  {
    id: "pdf",
    label: "PDF Tools",
    tools: [
      { icon: Combine, title: "PDF Merge", desc: "Combine multiple PDFs into one.", demo: "merge" },
      { icon: Scissors, title: "PDF Split", desc: "Extract specific pages from a PDF.", demo: "split" },
      { icon: Minimize2, title: "PDF Compress", desc: "Reduce PDF file size.", demo: "compress-pdf" },
      { icon: RefreshCw, title: "PDF Convert", desc: "Convert PDF to images and vice-versa.", demo: "convert-pdf-img" },
      { icon: RotateCw, title: "PDF Rotate", desc: "Rotate PDF pages.", demo: "rotate" },
      { icon: Crop, title: "PDF Crop", desc: "Crop and tilt PDF pages.", demo: "crop" },
      { icon: Trash2, title: "PDF Delete", desc: "Remove pages from a PDF.", demo: "delete" },
      { icon: ArrowUpDown, title: "PDF Reorder", desc: "Drag & drop to reorder pages.", demo: "reorder" },
      { icon: Eye, title: "PDF View", desc: "High-performance PDF viewer.", demo: "view" },
      { icon: FileText, title: "PDF to Word", desc: "Convert PDF text into editable Word.", demo: "convert-pdf-word" },
      { icon: Img, title: "PDF to Image", desc: "Convert pages into JPEG / PNG.", demo: "convert-pdf-img" },
      { icon: Files, title: "Image to PDF", desc: "Combine JPG / PNG into one PDF.", demo: "convert-img-pdf" },
      { icon: ImagePlus, title: "Add Image to PDF", desc: "Overlay images onto PDF pages.", demo: "addimage" },
      { icon: PenTool, title: "Add Signature", desc: "Draw or upload & place your signature.", demo: "sign" },
      { icon: Type, title: "Add Text to PDF", desc: "Add text annotations to a PDF.", demo: "text" },
      { icon: Droplets, title: "Add Watermark", desc: "Custom text or image watermark stamps.", demo: "watermark" },
      { icon: Hash, title: "Page Numbers", desc: "Automatic page numbering.", demo: "pagenum" },
    ],
  },
  {
    id: "img",
    label: "Image Tools",
    tools: [
      { icon: FileArchive, title: "Compress Image", desc: "Shrink file size, keep quality.", demo: "compress-img" },
      { icon: RefreshCw, title: "Image Converter", desc: "Convert JPEG, PNG & WebP.", demo: "convert-img" },
      { icon: Crop, title: "Image Crop", desc: "Precision crop with aspect presets.", demo: "crop" },
      { icon: Scaling, title: "Image Resize", desc: "Resize to exact dimensions.", demo: "resize" },
      { icon: SlidersHorizontal, title: "Adjust", desc: "Brightness, contrast & saturation.", demo: "adjust" },
    ],
  },
  {
    id: "ai",
    label: "AI Tools",
    tools: [
      { icon: Wand2, title: "Remove Background", desc: "AI-powered instant background removal.", demo: "removebg", ai: true },
      { icon: Sparkles, title: "Fix Scan (AI)", desc: "Enhance blurry / low-quality scans.", demo: "fixscan", ai: true },
      { icon: Camera, title: "Photo Studio Effect", desc: "Studio enhance & backdrops for passport / ID photos.", demo: "photostudio", ai: true },
    ],
  },
];

export const navServices = [
  "Customers", "Services", "Applications", "Inbound Tasks", "Revenue & Expenses",
  "Wallet", "25+ Tools", "Employee Management", "Subscription & Billing", "Refer & Earn",
];
