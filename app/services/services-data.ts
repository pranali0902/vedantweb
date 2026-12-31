
export interface ServiceSection {
  heading: string;
  paragraphs: string[];
}

export interface Service {
  title: string;
  description: string[];
  image?: string;
  imageAlt?: string;
  sections: ServiceSection[];
}

export const servicesData: Record<string, Service> = {
  "online-onsite": {
    title: "ONLINE AND ONSITE SUPPORT",
    description: [
      "Tally Installation & implementation, Data synchronisation, Data Migration or Splitting, Training or incidental support, in any cases you can count on us. Our engineer can visit onsite or attend your queries remotely.",
      "7500+ customers and 12 years of experience in Tally itself proves Vedant Soft a highly efficient service partner. A team of well trained and experienced Service Engineers is available here for Tally Online Support or an Onsite visit to ensure you get best answers to all your queries without any delay. With the help of Tally Solutions, Vedant Soft conducts monthly online tests and provides regular internal training to our Service Engineers to improve their knowledge base. The result of this is a strong service team with excellent knowledge in Tally, be it Onsite or Remote Support (using remote communication software products)"
    ],
    image: "/service1.jpg",
    imageAlt: "Online and onsite Tally support",
    sections: [
      {
        heading: " ",
        paragraphs: [
          " ",
          " "
        ]
      },
      {
        heading: " ",
        paragraphs: [
          " "
        ]
      }
    ]
  },

  "tally-amc": {
    title: "TALLY ANNUAL MAINTENANCE CONTRACT",
    description: [
      "Vedant Soft is a Certified Trusted Tally Partner, Tally Service Partner & Integrator providing highly customized business solutions on Tally Platform and is fully committed to providing the best quality customer care service. We want to ensure that our customers receive the best possible services - offering all-round peace of mind, with priority access to our technical team. Vedant Soft Tally Annual Support Cover provides direct access from the people who knows Tally best.",
      "Get Peace of Mind for a whole year along with Quick Answers from Vedant Support Experts. We have 10+ professional for AMC services & experienced team who will take care of all the queries reported by the customer and save precious time by getting the solutions to the Tally issues with our Tally experts team.",
      "You'll get accurate answers fast, so that you can get back to work immediately with unlimited calls, chat, email with unrestricted onsite visit support, and instant remote access support. With our unrivaled expertise and experience in the Tally domain, you can have confidence in the technical support that you receive from Vedant, and ultimately PEACE OF MIND that you will be getting the correct solution in any given situation. Our flexible ASC service plan provide the support as per your need. ERP+ business module free."
    ],
    image: "/service2.jpg",
    imageAlt: "Tally Annual Maintenance Contract",
    sections: [
      {
        heading: "What Makes Us Different",
        paragraphs: [
          "Whether you have just begun using Tally or it’s been years, our team with high expertise in Tally is always available to support your query and doubts, so for the continuity of your business support system you have to start / renew your Tally AMC (Annual Maintenance Contract). By renewing your Tally AMC you can continue using our uninterrupted support system with the phone email, chat, and remote support, not only this renewing your Tally annual cover contract properly from time to time make you our valuable customer with special privileges. It is not possible to wait for a person to visit your office when you need a query to be solved NOW. What you need is a Tally guide who can understand your requirement & offer an immediate resolution. That’s why people count onSAS when it matters the most. Our team of experienced Tally.ERP 9 support persons is just a phone call away."
           
        ]
      },
      {
        heading: " ",
        paragraphs: [
          "❯  Accounts Management (Final Account, MIS, Report,Cost Centre, Budget & Sceinario) ",
          "❯  Inventory Management (Stock Management, Stock query, Order Process, Valuation)",
          "❯  Taxation(GST, E-Invoice, E-Way Bill,GSTR1, GSTR2,GSTR3b).",
          "❯  TDS, TCS , MSME etc..",
          "❯  Payroll (Payslip, Paysheet,Attendnance,PT,PF etc).",
          "❯  Troubleshooting (License Management, Data Maintenance & repaire).",
          "❯  Online Management (Remote Management, Web-Browser, Syscronization etc.)"
        ]
      }
    ]
  },

  "implementation": {
    title: "IMPLEMENTATION",
    description: [
      " Planing : - Understanding what you want out of your side and how do you plan to implement it.",
      " Design : - We will Create a beautiful idea simplyfied work in software for your business daytoday work.",
      "Implement : - After successful desgining the idea & training implement in yours company"
    ],
    image: "/service3.jpg",
    imageAlt: " ",
    sections: [
      {
        heading: " ",
        paragraphs: [
          "   ",
          "  "
        ]
      },
      {
        heading: " ",
        paragraphs: [
          "   "
        ]
      }
    ]
  },

  "corporate-training": {
    title: "CORPORATE TRAINING",
    description: [
      " Vedant Soft comes from the House of Tally and serves as the education initiative of Tally Solutions. It goes without saying that we are the creator of the country’s simplest and popular Business Software – Tally. Our years of domain expertise – ensures we bring the best-in-the-industry learning courses and certifications on Accounting with TallyPrime! The in-demand Tally Certifications and Tally Courses hone your skill, increase your chances of better job prospects, higher pay and new career opportunities. ",
      " First impression is the best impression, we ensure and assure the same! Our attention to quality, our years of experience and domain expertise enable us to stand out from the rest and make Tally the top skill to learn. We ensure results while keeping a close eye on industry updates and requirements. The relevance and expertise brought in by Tally Courses and Certifications give our candidates an extra edge over others in interviews, jobs and career progressions. ",
      "Our courses and certifications are curated by creators of the product and industry experts We have a strong network of partners across India for providing you easy access and better assistance Our systematically designed course modules provide orderly and optimal online learning experience",
      "Our courses ensure career progression and management across multiple industries Our Tally Courses and Tally Certifications are industry- recognized Online assessment availability with our courses Our courses can be accessed through Tally Education Content App Our online courses can be accessed and learnt from anywhere and everywhere Guided and thoughtfully created sessions for mastering the art of job interviews Assistance in securing a job you deserve",
      "You'll get accurate answers fast, so that you can get back to work immediately with unlimited calls, chat, email with unrestricted onsite visit support, and instant remote access support. With our unrivaled expertise and experience in the Tally domain, you can have confidence in the technical support that you receive from Vedant, and ultimately PEACE OF MIND that you will be getting the correct solution in any given situation. Our flexible ASC service plan provide the support as per your need. ERP+ business module free."
    ],
    image: "/service4.png",
    imageAlt: "Corporate Tally training",
    sections: [
      {
        heading: " ",
        paragraphs: [
          " ",
          " "
        ]
      }
    ]
  },

  "customization": {
    title: "TALLY CUSTOMIZATION & PROGRAMMING",
    description: [
      "  SAS with people experienced in Tally for more than 10 years are most competent to extend the capabilities of Tally products. These product enhancements get plugged in seamlessly to deliver a great user experience. Tally Prime is architected to be a platform and is designed to support extensive customizations. Tally Prime comes with an execution Kernel, an interpreter and a development language “Tally definition Language (TDL)”.",

      " With a team of experience developers, SAS executed 1000+ projects to customize Tally Prime as per customer’s requirements. Before engaging in any customization, SAS ensure that users should have implemented existing / available standard functionalities. "
    ],
    image: "/service5.png",
    imageAlt: "Tally customization services",
    sections: [
      {
        heading: " ",
        paragraphs: [
          " SAS offers integration services for interchange of Data between Tally Prime and other databases. SAS can integrate with Excel, SQL Server, SAP or any other databases. We can integrate with any market portal through API. SAS can integrate with any database with Tally Prime either on a batch mode or in real-time.",

          "❯ Print outs that require specific columns, notes, page size; to fit pre-printed stationery",
          "❯ Documents like invoices, purchase orders with logos, specific formats, terms and conditions",

          "❯ Additional fields to capture specific information Specific security rules Integrate.",
          "❯ With your employee attendance system",
          "❯ Integrate with any CRM (Extend to the web and mobile devices, including SMS notifications)."

        ]
      }
    ]
  },

  "tally-ons": {
    title: "TALLY ADD-ONS",
    description: [
      " Extensions are new functionality built over default Tally features. You can extend TallyPrime with more than 800+ ready-to-plug-in extensions. You can enhance your business by adding a feature, functionality, office productivity tools, and so on by adding the extensions available in ‘Tally Shop’",
      "Choose from an entire range of add-ons across 17 categories such as Invoicing, Workflow Management, Business Verticals, Alerts & Controls, and many more. All it takes is ONE CLICK and the Add-on is streamed into your PC, installed, licensed and immediately available for use! Buy, Install, Use…in seconds!",
      "You'll get accurate answers fast, so that you can get back to work immediately with unlimited calls, chat, email with unrestricted onsite visit support, and instant remote access support. With our unrivaled expertise and experience in the Tally domain, you can have confidence in the technical support that you receive from Vedant, and ultimately PEACE OF MIND that you will be getting the correct solution in any given situation. Our flexible ASC service plan provide the support as per your need. ERP+ business module free.",
      "Tally is designed to meet your specific business requirements through a host of extensions and integrations, built by thousands of developers"
    ],
    image: "/service6.webp",
    imageAlt: "Tally add-on solutions",
    sections: [
      {
        heading: " -----------------------TALLY-ONS LIST------------------------",
        paragraphs: [
          "❯  Party Previous Balance Prime",
        "❯ Import Masters from Excel",
    "❯ Print Signature in Invoice/Voucher",
"❯ Double Discount Sales Voucher .",
"❯ Auto Backup Utility Prime", 
"❯ Detailed Balance Sheet and Profit Loss",
"❯ Import Sales with Inventory From Excel",
"❯ Bank Statement Import", 
"❯ Barcode Label Print",
"❯ Voucher Approval",
"❯ Cost Centre Wise Profit and Loss Account","❯ Grid Lines in Invoice","❯ Print Seal and Signature on Invoice","❯ UPI QR Code in Tally Invoice","❯ Track Agent wise Sales and Outstanding","❯ Owners Dash Board","❯ Negative Stock Blocking","❯ Clear bill date and unclear bill amount 1",

"❯ Edit Log Dashboard","❯ Edit Log Track User-wise History","❯ Lock Filed GSTR Vouchers","❯ Clause 44AB of Form 3CD","❯ Party Ledger Supporting Documents","❯ GST Registration wise Purchase Tile in Dashboard","❯ GST Registration wise Sales Tile in Dashboard","❯ MSME Compliance in Tally","❯ Show UDYAM while Transaction Entry","❯ Advanced Payment Advice",

"❯ RTGS Payment Letter","❯ INSTRUMENT Detail in Narration Prime","❯ BRS Balance in Bank Books","❯ Bank Reconciliation Date in Ledger","❯ Bank Over Draft Limit Management"

      ]
      }
    ]
  },

  "free-tdl": {
    title: "FREE TDL  ",
    description: [
      " ",
      "   "
    ],
    sections: [
      {
        heading: "FEATURE OF FREE TDL FOR E-INVOICE TALLY PRIME!",
        paragraphs: [
          "  Block alter sales voucher after E-invoice",
          "Save Paper for E-Invoice",
          "Address Books"
        ]
      }
    ]
    
  }
};
