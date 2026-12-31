  
import PageIntro from "@/components/PageIntro";
import FeatureCarousel, {
  Feature,
} from "@/components/FeatureCarousel";
import { notFound } from "next/navigation";

interface AppSection {
  heading: string;
  description?: string;
  features: Feature[];
}

interface AppData {
  title: string;
  subtitle: string;
  sections: AppSection[];
}

const appData: Record<string, AppData> = {
  accounting: {
    title: "Accounting",
    subtitle: "Smart Accounting Management",
    sections: [
      {
        heading: "Accounting made effortless",
         description:"Imagine one AI-native Accounting platform for all your financial operations, from reconciliation and expenses to tax returns and real-time reporting. Fast, complete, and simple.",
        features: [
          {
            category: " ",
            title: "5 seconds from login to vendor bill",
            description: "  Speed matters. All operations are processed in less than 90 milliseconds, faster than the blink of an eye. It helps accountants do much more in less time.A snappy interface is a game changer.",
            image: "/acc1.webp",
          },
          {
            category: " ",
            title: "No data entry!Just automation ",
            description: "Experience zero data entry. Our advanced AI-powered invoice data capture has a 98% recognition rate. All you have to do is to validate the invoice.",
            image: "/acc2.webp",
          },
          {
            category: " ",
            title: "Enjoy the mobile experience",
            description: "Your mobile companion. Take pictures of your expenses, and let the Artificial Intelligence do the rest!",
            image: "/acc3.webp",
          },
        ],
      },
    ],
  },

  crm: {
    title: "CRM",
    subtitle: "Smart Customer Relationship Management",
    sections: [
      {
        heading: "Customer Relationship Maximized",
        description:"AI-native CRM to track leads, get accurate forecasts and close more opportunities.",
        features: [
          {
            category: " ",
            title: "Never miss out on a follow-up",
            description: "Schedule calls, meetings, mailings, or quotations in a few clicks in the contact management software. Odoo automatically plans the next activity based on your sales script.",
            image: "/crm1.svg",
          },
          {
            category: " ",
            title: " Effortless communication means no miscommunication",
            description: "Communication is key to enhancing customer relationships. Incoming emails are automatically added to your pipeline, and all contact with your team and customers is made from a single place, ensuring easy access to information at all times.",
            image: "/crm2.webp",
          },
          {
            category: " ",
            title: " Attractive quotations in two clicks",
            description: " Create professional-looking quotations in no time with the user-friendly interface of our sales tool. Select your products from the catalog and let Odoo handle the rest.    ",
            image: "/crm3.webp",
          },
        ],
      },
    ],
  },

  sales: {
    title: "Sales",
    subtitle: "Smart Sales Management Solutions",
    sections: [
      {
        heading: "Quotations that convert",
        description:"Boost your sales with professional quotes, product configurators, electronic signatures, online payments, upsells and much more.",
        features: [
          {
            category: " ",
            title: "Use quote templates to automate common orders",
            description: " Automatically apply the correct pricing and taxes to every customer.Skip time-consuming tasks to focus on what matters most: selling! ",
            image: "/sales1.webp",
          },
          {
            category: " ",
            title: "Close deals faster with the customer portal",
            description: "Let customers help themselves! Customers can access their quotations, sales orders, delivery orders, and more..Save time with online payments, and close deals faster with e-signatures on quotations, contracts, and any other PDF.",
            image: "/sales2.webp",
          },
          {
            category: " ",
            title: "Only focus on qualified leads",
            description: "Generate qualified leads through website visits, marketing campaigns, email aliases, event registrations, and more.AI-powered lead scoring narrows down which leads are worth your sales team's valuable time.",
            image: "/sales3.webp",
          },
          {
            category: " ",
            title: "  Complete product control",
            description: "   Set up unique product pricing, variants, and categories that integrate with eCommerce, Inventory, and Manufacturing.",
            image: "/sales4.webp",
          },
        ],
      },
    ],
  },

  invoicing: {
    title: "Invoicing",
    subtitle: "Professional Invoice Management",
    sections: [
      {
        heading: "Complete Invoice Management",
        description:"Send and receive unlimited e-invoices for free. Automate payments and reminders to get paid faster.",
        features: [
          {
            category: " ",
            title: "Click.Invoice sent",
            description: "All the essential elements of an invoice are prepped just for you: customer details, products and prices, tax rates, etc. Your invoice is - literally - one click away.",
            image: " ",
            video: "/invoice4.webm",
          },
          {
            category: " ",
            title: "Your invoices in your pocket",
            description: "Use the mobile app to issue invoices to your customers, update payment status, or even create batch payments for your vendor bills! Anytime, anywhere.",
            image: "/invoice1.webp",
          },
          {
            category: " ",
            title: "Get paid    in a flash",
            description: "    Online payments. Redirect your clients to a flawless customer portal and let them pay with their preferred online payment method.",
            image: "/invoice2.webp",
          },
          {
            category: " ",
            title: "Connect your bank Automate follow-ups",
            description: "Track open payments with clear statuses and due dates.Set reminders for entries that need follow-up.",
            image: "/invoice3.webp",
          },
        ],
      },
    ],
  },
};
export function generateStaticParams() {
  return [
    { slug: "accounting" },
    { slug: "crm" },
    { slug: "sales" },
    { slug: "invoicing" },
  ];
}
export default async function ApplicationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const app = appData[slug];

  if (!app) {
    notFound();
  }

  return (
    <PageIntro title={app.title} subtitle={app.subtitle}>
      <main>
        {app.sections.map((section, index) => (
          <FeatureCarousel
            key={index}
            heading={section.heading}
            description={section.description}
            features={section.features}
          />
        ))}
      </main>
    </PageIntro>
  );
}
