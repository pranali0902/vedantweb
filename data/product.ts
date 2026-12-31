import {
  Calculator,
  Receipt,
  Package,
  Settings,
  Link,
  Headphones,
  Users,
  UserPlus,
  ShoppingCart,
  Workflow,
  FileText,
  Cloud,
  Server,
  ShieldCheck,
  Database,
  BarChart3,
  BriefcaseBusiness,
  Globe,
  HardDrive,
  Lock,
  TrendingUp,
  ClipboardList,
  MessageSquare,
  Code,
  Monitor,
  LifeBuoy,
  
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface ProductFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface Product {
  name: string;
  subtitle: string;
  description: string;
  tag: string;
   image: string;
  features: ProductFeature[];
  services: string[];
  benefits: string[];
  button: string;
}
export const products: Record<string, Product> = {
  tally: {
    
    name: "Tally & TallyPrime",
    subtitle: "Simplify Accounting. Manage Your Business Better.",
    description:
      "Manage accounting, GST, inventory, banking and business operations with TallyPrime. Vedant Soft provides Tally licensing, implementation, customization, training and ongoing support.",
    tag: "ACCOUNTING SOLUTIONS",
    image: "/tally.jpg",

    features: [
      {
        icon: Calculator,
        title: "Accounting Management",
        description:
          "Manage ledgers, vouchers, balance sheets, profit and loss statements and financial reports."
      },
      {
         icon: Receipt,
        title: "GST Management",
        description:
          "Manage GST transactions, tax reports, returns and e-invoicing workflows."
      },
      {
        icon: Package,
        title: "Inventory Management",
        description:
          "Manage stock, godowns, purchases, sales and inventory reports."
      },
      {
        icon: Settings,
        title: "Tally Customization",
        description:
          "Customize invoices, reports, vouchers and workflows according to business requirements."
      },
      {
        icon: Link,
        title: "Tally Integration",
        description:
          "Connect Tally with Excel, databases, CRM and other business applications."
      },
      {
        icon: Headphones,
        title: "Tally Support & AMC",
        description:
          "Get installation, implementation, training, maintenance and technical support."
      }
    ],

    services: [
      "TallyPrime License",
      "Tally Implementation",
      "Tally Customization",
      "Tally AMC",
      "Tally Training",
      "Tally Data Migration",
      "Tally Integration",
      "Tally On Cloud"
    ],

    benefits: [
      "Simplified accounting operations",
      "Improved financial reporting",
      "Better inventory management",
      "Reduced manual data entry",
      "Customized business workflows"
    ],

    button: "Request a Tally Demo"
  },

  zoho: {
    
    name: "Zoho Solutions",
    subtitle: "Connect Your Business with Smart Applications.",
    description:
      "Manage your business using connected Zoho applications for accounting, customer relationships, productivity and business automation.",
    tag: "BUSINESS APPLICATIONS",
    image: "/zoho.jpg",

    features: [
      {
         icon: Users,
        title: "Zoho CRM",
        description:
          "Manage customer information, sales pipelines, leads and follow-ups."
      },
      {
         icon: Calculator,
        title: "Zoho Books",
        description:
          "Manage accounting, invoicing, expenses and financial transactions."
      },
      {
          icon: Code,
        title: "Zoho Creator",
        description:
          "Build custom business applications and automate workflows."
      },
      {
        icon: MessageSquare,
        title: "Zoho Desk",
        description:
          "Manage customer support requests and service operations."
      },
      {
         icon: Package,
        title: "Zoho Inventory",
        description:
          "Manage inventory, orders and stock operations."
      },
      {
        icon: Workflow,
        title: "Zoho Integration",
        description:
          "Connect business applications and streamline information sharing."
      }
    ],

    services: [
      "Zoho CRM Implementation",
      "Zoho Books Setup",
      "Zoho Creator Development",
      "Zoho Desk Setup",
      "Zoho Inventory",
      "Zoho Integration",
      "Zoho Customization"
    ],

    benefits: [
      "Connected business applications",
      "Better customer management",
      "Improved productivity",
      "Automated workflows",
      "Centralized business information"
    ],

    button: "Request a Zoho Demo"
  },

  cloud: {
   
    name: "Cloud Services",
    subtitle: "Access Your Business From Anywhere.",
    description:
      "Enable flexible business operations with cloud hosting, remote access, cloud storage, backup and managed cloud infrastructure.",
    tag: "CLOUD TECHNOLOGY",
    image: "/cloud.jpg",

    features: [
      {
          icon: Cloud,
        title: "Tally on Cloud",
        description:
          "Access your Tally application remotely through a cloud-hosted environment."
      },
      {
         icon: Server,
        title: "Cloud Hosting",
        description:
          "Host business applications and services on cloud infrastructure."
      },
      {
         icon: Database,
        title: "Dedicated Servers",
        description:
          "Cloud server solutions for business applications and workloads."
      },
      {
         icon: HardDrive,
        title: "Cloud Backup",
        description:
          "Support business continuity with backup and recovery solutions."
      },
      {
         icon: Globe,
        title: "Remote Access",
        description:
          "Enable authorized users to access business applications remotely."
      },
      {
        icon: ShieldCheck,
        title: "Cloud Security",
        description:
          "Implement access controls and security measures for cloud environments."
      }
    ],

    services: [
      "Tally on Cloud",
      "Cloud Hosting",
      "VPS Hosting",
      "Dedicated Servers",
      "Cloud Backup",
      "Cloud Migration",
      "Managed Cloud Services"
    ],

    benefits: [
      "Flexible remote access",
      "Centralized applications",
      "Scalable infrastructure",
      "Business continuity support",
      "Improved collaboration"
    ],

    button: "Request a Cloud Consultation"
  },

  "crm": {
    
    name: "Udaan CRM",
    subtitle: "Build Better Customer Relationships. Close More Deals.",
    description:
      "Manage customer relationships, sales activities, leads and follow-ups with CRM solutions designed to improve sales workflows.",
    tag: "CUSTOMER MANAGEMENT",
    image: "/crm.png",

    features: [
      {
         icon: UserPlus,
        title: "Lead Management",
        description:
          "Organize leads and manage customer enquiries."
      },
      {
        icon: Users,
        title: "Customer Management",
        description:
          "Maintain customer information and interaction history."
      },
      {
          icon: TrendingUp,
        title: "Sales Management",
        description:
          "Manage sales activities and track business opportunities."
      },
      {
        icon: ClipboardList,
        title: "Follow-up Management",
        description:
          "Organize reminders, customer follow-ups and sales activities."
      },
      {
        icon: BarChart3,
        title: "Sales Reporting",
        description:
          "Monitor sales activities and review business performance."
      },
      {
          icon: Workflow,
        title: "Workflow Management",
        description:
          "Organize business processes and improve team coordination."
      }
    ],

    services: [
      "CRM Implementation",
      "Lead Management",
      "Customer Management",
      "Sales Workflow Setup",
      "CRM Customization",
      "CRM Training",
      "Technical Support"
    ],

    benefits: [
      "Organized customer information",
      "Improved sales coordination",
      "Better follow-up management",
      "Centralized lead tracking",
      "Improved business visibility"
    ],

    button: "Request a CRM Demo"
  },

  sap: {
    
    name: "SAP Business One",
    subtitle: "One ERP Solution. Complete Business Control.",
    description:
      "SAP Business One helps businesses manage accounting, purchasing, inventory, sales, customer relationships, reporting and analytics through an integrated ERP solution.",
    tag: "ENTERPRISE ERP",
    image: "/sap.jpg",

    features: [
      {
         icon: Calculator,
        title: "Financial Management",
        description:
          "Manage accounting, financial transactions and reporting."
      },
      {
         icon: Package,
        title: "Inventory Management",
        description:
          "Monitor stock levels, warehouses and inventory movements."
      },
      {
         icon: ShoppingCart,
        title: "Sales Management",
        description:
          "Manage sales orders, deliveries and customer transactions."
      },
      {
        icon: BriefcaseBusiness,
        title: "Purchasing Management",
        description:
          "Manage purchasing processes and supplier information."
      },
      {
        icon: Users,
        title: "Customer Management",
        description:
          "Maintain customer information and business relationships."
      },
      {
        icon: BarChart3,
        title: "Reporting & Analytics",
        description:
          "Access business reports and operational insights."
      }
    ],

    services: [
      "SAP Business One Implementation",
      "ERP Consultation",
      "ERP Customization",
      "Data Migration",
      "Integration",
      "User Training",
      "Technical Support"
    ],

    benefits: [
      "Integrated business management",
      "Centralized business information",
      "Improved operational visibility",
      "Streamlined business processes",
      "Better management reporting"
    ],

    button: "Request an SAP Consultation"
  }
};

const createServicePage = (
  name: string,
  subtitle: string,
  description: string,
  services: string[],
  features: ProductFeature[],
  benefits: string[],
  button: string,
  image = "/tally.jpg",
): Product => ({
  name,
  subtitle,
  description,
  tag: "VEDANT SOFT SERVICES",
  image,
  features,
  services,
  benefits,
  button,
});
const createOfferingPage = (
  name: string,
  description: string,
  button = "Request a Consultation",
): Product =>
  createServicePage(
    name,
    `Professional ${name} solutions for your business.`,
    description,
    [
      `${name} Setup`,
      `${name} Implementation`,
      `${name} Configuration`,
      `${name} Support`,
      `${name} Maintenance`,
    ],
    [
      {
        icon: Settings,
        title: "Implementation",
        description: `Professional ${name} setup and implementation for your business.`,
      },
      {
        icon: Database,
        title: "Business Management",
        description: "Organize your business information and workflows.",
      },
      {
        icon: Headphones,
        title: "Technical Support",
        description: "Get professional assistance and ongoing support.",
      },
    ],
    [
      "Solutions aligned with business requirements",
      "Organized business workflows",
      "Professional implementation assistance",
      "Ongoing technical support",
    ],
    button,
    "/cloud.jpg",
  );
export const servicePages: Record<string, Product> = {
  "amc": createServicePage(
    "AMC ",
    
    "Reliable Tally support for your business.",
    "Get ongoing Tally assistance for installation, maintenance, troubleshooting and day-to-day business needs.",
    ["AMC ", "Tally Support", "Troubleshooting", "Renewal Assistance"],
    [
      { icon: Headphones, title: "Technical Support", description: "Get help with Tally issues and everyday usage questions." },
      { icon: Settings, title: "Maintenance", description: "Keep your Tally setup maintained as your business needs change." },
      { icon: ShieldCheck, title: "Reliable Assistance", description: "Get support from a team familiar with Tally and business workflows." },
    ],
    ["Ongoing Tally assistance", "Help with common technical issues", "Support for business continuity"],
    "Request AMC  Support",
  ),
  "corporate-training": createServicePage(
    "Corporate Training",
    "Help your team work confidently in Tally.",
    "Practical Tally training for teams, tailored to the accounting and business workflows they use every day.",
    ["Corporate Training", "Tally Training", "Team Onboarding", "Workflow Guidance"],
    [
      { icon: Users, title: "Team Training", description: "Train employees to use Tally in their day-to-day roles." },
      { icon: Calculator, title: "Accounting Workflows", description: "Build confidence with common accounting and reporting tasks." },
      { icon: ClipboardList, title: "Guided Learning", description: "Give your team practical guidance based on business workflows." },
    ],
    ["More confident Tally users", "Consistent team workflows", "Training aligned to business needs"],
    "Request Corporate Training",
  ),
  implementation: createServicePage(
    "Implementation",
    "Set up Tally around the way your business works.",
    "Get assistance with Tally setup, company configuration, data migration and the steps needed to get your team started.",
    ["Tally Implementation", "Company Setup", "Data Migration", "User Onboarding"],
    [
      { icon: Settings, title: "Tally Setup", description: "Configure Tally for your company and accounting requirements." },
      { icon: Database, title: "Data Migration", description: "Move existing business data into your Tally setup." },
      { icon: Users, title: "Team Onboarding", description: "Help users get started with the workflows they need." },
    ],
    ["A guided setup process", "Support for data migration", "A smoother start for your team"],
    "Discuss Tally Implementation",
  ),
  "tally-customization": createServicePage(
    "Tally Customization",
    "Make Tally fit your business workflow.",
    "Customize Tally reports, invoices and workflows to better support the way your business operates.",
    ["Tally Customization", "Custom Reports", "Invoice Changes", "Workflow Updates"],
    [
      { icon: Settings, title: "Workflow Changes", description: "Adapt Tally workflows to your business requirements." },
      { icon: FileText, title: "Reports & Invoices", description: "Customize reports and invoice layouts for your team." },
      { icon: Link, title: "Connected Systems", description: "Explore integrations between Tally and your business tools." },
    ],
    ["Workflows shaped around your needs", "Clearer business reporting", "A more useful Tally experience"],
    "Discuss Tally Customization",
  ),
  "web-development": createServicePage(
    "Web Development",
    "Web experiences built for your business.",
    "Plan and build responsive websites that present your business clearly and work across desktop and mobile devices.",
    ["Web Development", "Responsive Websites", "Website Updates", "Business Integrations"],
    [
      { icon: Code, title: "Website Development", description: "Build website experiences around your business requirements." },
      { icon: Monitor, title: "Responsive Design", description: "Support visitors using desktop, tablet and mobile screens." },
      { icon: Link, title: "Business Integrations", description: "Connect website experiences with your business tools." },
    ],
    ["A clear online presence", "Responsive website experiences", "Room to evolve with your business"],
    "Discuss Web Development",
    
    
  ),
  "tally-prime-and-tally-service": createServicePage(
  "Tally Prime & Tally Service",
  "Simplify Accounting. Manage Your Business Better.",
  "Get complete TallyPrime solutions including licensing, installation, implementation, customization, training and ongoing support.",
  [
    "TallyPrime License",
    "Tally Implementation",
    "Tally Customization",
    "Tally AMC",
    "Tally Training",
    "Tally Data Migration",
    "Tally Integration"
  ],
  [
    {
      icon: Calculator,
      title: "Accounting Management",
      description: "Manage ledgers, vouchers and financial reports."
    },
    {
      icon: Receipt,
      title: "GST Management",
      description: "Manage GST transactions and tax reports."
    },
    {
      icon: Package,
      title: "Inventory Management",
      description: "Manage stock, purchases and sales."
    },
    {
      icon: Settings,
      title: "Tally Customization",
      description: "Customize reports, invoices and workflows."
    },
    {
      icon: Database,
      title: "Data Migration",
      description: "Get assistance migrating existing business data."
    },
    {
      icon: Headphones,
      title: "Technical Support",
      description: "Get professional installation and technical support."
    }
  ],
  [
    "Simplified accounting operations",
    "Improved financial reporting",
    "Better inventory management",
    "Reduced manual data entry"
  ],
  "Request a Tally Demo",
  "/tally.jpg"
),
"tally-server9": createServicePage(
  "Tally Server9",
  "Powerful Multi-user Accounting for Your Business.",
  "Get professional Tally Server9 installation, configuration and support for your multi-user accounting environment.",
  [
    "Server Installation",
    "Server Configuration",
    "Multi-user Access",
    "Performance Support",
    "Technical Support"
  ],
  [
    {
      icon: Server,
      title: "Server Installation",
      description: "Professional server installation and configuration."
    },
    {
      icon: Users,
      title: "Multi-user Access",
      description: "Support collaborative accounting workflows."
    },
    {
      icon: ShieldCheck,
      title: "Security Management",
      description: "Configure user access and permissions."
    },
    {
      icon: Database,
      title: "Data Management",
      description: "Support organized accounting data management."
    },
    {
      icon: TrendingUp,
      title: "Performance Support",
      description: "Get assistance with server performance."
    },
    {
      icon: Headphones,
      title: "Technical Support",
      description: "Get professional technical assistance."
    }
  ],
  [
    "Centralized accounting operations",
    "Improved team collaboration",
    "Organized multi-user access",
    "Professional server assistance"
  ],
  "Request a Server Consultation",
  "/tally.jpg"
),
"tally-web-app": createServicePage(
  "Tally Web App",
  "Access Your Business Information Anywhere.",
  "Explore web-based solutions to access business information and manage accounting workflows remotely.",
  [
    "Web Application",
    "Remote Business Access",
    "Web-based Reporting",
    "Application Configuration",
    "User Management",
    "Technical Support"
  ],
  [
    {
      icon: Globe,
      title: "Web-based Access",
      description: "Access supported business applications through a web interface."
    },
    {
      icon: Monitor,
      title: "Remote Access",
      description: "Access business information from supported devices."
    },
    {
      icon: BarChart3,
      title: "Business Reporting",
      description: "View business information and reports."
    },
    {
      icon: Users,
      title: "User Management",
      description: "Manage authorized users and access requirements."
    },
    {
      icon: ShieldCheck,
      title: "Access Security",
      description: "Support controlled access to business applications."
    },
    {
      icon: Headphones,
      title: "Technical Support",
      description: "Get help with configuration and application usage."
    }
  ],
  [
    "Flexible business access",
    "Convenient information availability",
    "Improved workflow flexibility",
    "Better business visibility"
  ],
  "Request a Web App Demo",
  "/tally.jpg"
),
  // CLOUD SOLUTIONS

  "tally-on-cloud": createOfferingPage(
    "Tally On Cloud",
    "Access your Tally application remotely through a cloud-hosted environment. Get flexible access to your accounting operations."
  ),

  "busy-on-cloud": createOfferingPage(
    "Busy ON Cloud",
    "Access BUSY accounting software through cloud hosting and support your business operations remotely."
  ),

  "margepr-cloud": createOfferingPage(
    "MargePR Cloud",
    "Explore MargePR cloud solutions for accessing and managing your business applications."
  ),

  "backup-on-cloud": createOfferingPage(
    "Backup On Cloud",
    "Support business continuity with cloud-based backup solutions for your important business data."
  ),

  "virtual-cloud-server": createOfferingPage(
    "Virtual Cloud Server",
    "Get virtual cloud server solutions for hosting business applications and supporting remote operations."
  ),

  "ts-plus": createOfferingPage(
    "TS Plus",
    "Enable remote desktop and application access with TS Plus solutions for your business."
  ),

  // ERP SOLUTIONS

  "egpre": createOfferingPage(
    "EGPRE",
    "Explore EGPRE business management and ERP solutions to support your business operations."
  ),

  "odoo": createOfferingPage(
    "Odoo",
    "Manage business operations with Odoo ERP solutions, implementation and professional support."
  ),

  // PAYROLL HRMS

  "spine-hr-suite": createOfferingPage(
    "Spine HR Suite",
    "Manage employee information and HR operations with Spine HR Suite solutions."
  ),

  "spine-assets": createOfferingPage(
    "Spine Assets",
    "Manage organizational assets and related business processes with Spine Assets solutions."
  ),

  "international-spine-hr-suite": createOfferingPage(
    "International Spine HR Suite",
    "Explore international HR management solutions for employee and organizational operations."
  ),
};

