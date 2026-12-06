import { profile } from "./profile";
import { contact } from "./contact";
import { certificates } from "./certificates";

export interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string | null;
  relevant: boolean;
  responsibilities: string[];
}

export interface Education {
  institution: string;
  program: string;
  description: string;
}

export interface Resume {
  name: string;
  title: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
  certifications: typeof certificates;
}

export const resume: Resume = {
  name: profile.name,
  title: profile.title,
  location: "Richmond, Kentucky",
  email: contact.email,
  linkedin: contact.linkedin,
  github: contact.github,

  summary:
    "Google-certified data analyst with professional experience in data integration, technical support, and manufacturing operations. Skilled in analytical problem-solving, data validation, technical troubleshooting, and process improvement. Committed to using technology and data to improve workflows and support informed decision-making.",

  experience: [
    {
      id: "framebridge",
      company: "Framebridge",
      role: "Seasonal Art Tech",
      startDate: "2026-11",
      endDate: null,
      relevant: true,
      responsibilities: [
        "Consolidate multi-item customer orders, ensuring all components are accounted for before shipment.",
        "Support high-volume fulfillment operations, contributing to departmental output exceeding 2,000 units per day during peak season.",
        "Track and organize incomplete orders to maintain shipping accuracy and minimize fulfillment delays.",
        "Identify workflow bottlenecks and recommend process improvements to reduce unnecessary packaging, staging congestion, and handling.",
        "Adapt to changing production volumes and priorities while maintaining accuracy and productivity in a fast-paced manufacturing environment.",
      ],
    },
    {
      id: "shell",
      company: "Shell",
      role: "Cashier",
      startDate: "2026-05",
      endDate: "2026-08",
      relevant: false,
      responsibilities: [
        "Provided friendly and efficient customer service in a fast-paced retail environment.",
        "Operated cash registers and accurately processed cash, card, and other customer transactions.",
        "Maintained clean, organized, and properly stocked work areas.",
        "Followed company safety, security, and operating procedures.",
        "Assisted customers with questions and resolved routine issues professionally.",
      ],
    },
    {
      id: "saylors-auto-glass",
      company: "Saylor's Auto Glass",
      role: "Windshield Repair Technician",
      startDate: "2026-01",
      endDate: "2026-02",
      relevant: false,
      responsibilities: [
        "Prepared and cleaned vehicle glass for repair, replacement, and installation.",
        "Drove the company work van to customer locations, including residential and commercial sites.",
        "Assisted with windshield repairs, window motor work, and calibration procedures.",
        "Maintained a clean and safe work environment by removing glass, debris, and materials.",
      ],
    },
    {
      id: "call-center",
      company: "",
      role: "Call Center Agent",
      startDate: "2025-09",
      endDate: "2025-11",
      relevant: false,
      responsibilities: [
        "Handled inbound calls for multiple banking clients, assisting customers with account-related inquiries.",
        "Verified customer information while maintaining accuracy and confidentiality.",
        "Supported check ordering services for Harland Clarke, ensuring correct order processing.",
        "Provided clear and professional customer support while following established procedures.",
      ],
    },
    {
      id: "toyota-south",
      company: "Toyota South",
      role: "Automotive Detailer",
      startDate: "2025-05",
      endDate: "2025-09",
      relevant: false,
      responsibilities: [
        "Cleaned and detailed new and used vehicles to dealership standards for customer delivery.",
        "Drove and positioned vehicles on the lot, ensuring organization and efficient workflow.",
        "Operated both automatic and manual vehicles while transporting inventory as needed.",
        "Assisted with vehicle preparation, including fueling and staging for customer pickup.",
        "Completed vehicle transfers between dealership locations and customer sites.",
      ],
    },
    {
      id: "caseys",
      company: "Casey's",
      role: "Cashier / Store Associate",
      startDate: "2025-02",
      endDate: "2025-05",
      relevant: false,
      responsibilities: [
        "Provided fast and friendly customer service while handling cash and card transactions.",
        "Maintained store cleanliness and organization to company standards.",
        "Stocked shelves and fronted merchandise to ensure a well-presented sales floor.",
        "Assisted with food preparation and kitchen tasks as needed.",
        "Worked in a fast-paced environment while balancing multiple responsibilities.",
      ],
    },
    {
      id: "university-of-kentucky",
      company: "University of Kentucky",
      role: "IS Support Specialist I",
      startDate: "2024-02",
      endDate: "2024-12",
      relevant: true,
      responsibilities: [
        "Managed a high-volume ticket queue (200+ requests), providing timely support to users.",
        "Assisted mental health professionals with certification platform access and issue resolution.",
        "Handled customer service inquiries, including account and payment-related concerns.",
        "Conducted outbound calls to follow up on user requests and provide support.",
        "Utilized Zendesk and basic scripting to improve workflow efficiency.",
        "Assisted with content support, including editing media and contributing to internal tools.",
      ],
    },
    {
      id: "senture",
      company: "Senture LLC",
      role: "CMS Help Desk",
      startDate: "2023-05",
      endDate: "2024-02",
      relevant: true,
      responsibilities: [
        "Handled inbound calls supporting insurance agents with certification and marketplace-related issues.",
        "Assisted users with account access, compliance requirements, and system navigation.",
        "Provided clear and professional support in a structured, process-driven environment.",
        "Resolved issues efficiently while following established guidelines and procedures.",
      ],
    },
    {
      id: "bitwerx",
      company: "Bitwerx",
      role: "Data Integration Support Specialist",
      startDate: "2021-12",
      endDate: "2023-04",
      relevant: true,
      responsibilities: [
        "Performed data migrations for veterinary and dental practices between management systems.",
        "Troubleshot server, network, and data issues to ensure accurate system performance.",
        "Communicated with clients and internal teams to resolve technical and data-related problems.",
        "Conducted data validation and quality checks using SQL and internal tools.",
        "Installed and configured software remotely to support data integration and system setup.",
      ],
    },
  ],

  education: [
    {
      institution: "Eastern Kentucky University",
      program: "Coursework toward a Bachelor of Arts in Psychology",
      description:
        "Completed 89 credit hours. Developed critical thinking and communication skills through behavioral and cognitive psychology coursework.",
    },
  ],

  certifications: certificates,

  skills: [
    "Analytical Problem-Solving",
    "Process Improvement",
    "Data Analysis & Reporting",
    "Shipping & Fulfillment",
    "Technical Troubleshooting",
  ],
};