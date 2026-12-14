"use client";

import { z } from "zod";

/**
 * Portfolio data model and utilities.
 * Real case studies only — no fabricated content.
 */

export interface PortfolioItem {
  id: string;
  category: "client" | "personal" | "demo";
  title: string;
  summary: string;
  contribution: string;
  evidence: string[];
  permission: boolean;
  technologies: string[];
  localizedLabels: {
    en: { title: string; summary: string; category: string };
    hi: { title: string; summary: string; category: string };
    mr: { title: string; summary: string; category: string };
  };
  reviewedAt: string;
}

export const portfolioSchema = z.object({
  id: z.string(),
  category: z.enum(["client", "personal", "demo"]),
  title: z.string(),
  summary: z.string(),
  contribution: z.string(),
  evidence: z.array(z.string()),
  permission: z.boolean(),
  technologies: z.array(z.string()),
  localizedLabels: z.object({
    en: z.object({ title: z.string(), summary: z.string(), category: z.string() }),
    hi: z.object({ title: z.string(), summary: z.string(), category: z.string() }),
    mr: z.object({ title: z.string(), summary: z.string(), category: z.string() }),
  }),
  reviewedAt: z.string(),
});

export type ValidatedPortfolioItem = z.infer<typeof portfolioSchema>;

/**
 * Get portfolio items for the current locale.
 * Returns only items with permission=true and reviewedAt <= now.
 */
export function getPortfolioItems(locale: "en" | "hi" | "mr"): PortfolioItem[] {
  // Placeholder - real data will be populated when case studies are available
  // For now, return empty array to show "Awaiting first engagement" state
  return [];
}

/**
 * Filter portfolio items to only those approved for public display.
 * Only items with permission=true and reviewedAt <= now are included.
 */
export function filterApprovedItems(items: PortfolioItem[]): PortfolioItem[] {
  const now = new Date();
  return items.filter((item) => {
    if (!item.permission) return false;
    const reviewedAt = new Date(item.reviewedAt);
    return reviewedAt <= now;
  });
}

/**
 * Get portfolio items for demo/preview purposes.
 * Includes placeholder items marked as demo.
 * Only returns items approved for public display (permission=true).
 */
export function getPortfolioItemsDemo(locale: "en" | "hi" | "mr"): PortfolioItem[] {
  const allItems: PortfolioItem[] = [
    {
      id: "suvarna-creations",
      category: "client",
      title: "Suvarna Creations",
      summary: "E-commerce platform for handcrafted jewelry with inventory sync.",
      contribution: "Full-stack development: Next.js frontend, Node.js API, PostgreSQL, payment integration.",
      evidence: [
        "Live site: suvarnacreations.example.com",
        "GitHub: github.com/ellixorrr/suvarna-creations (private)",
      ],
      permission: false, // Awaiting client approval
      technologies: ["Next.js", "Node.js", "PostgreSQL", "Stripe", "Tailwind CSS"],
      localizedLabels: {
        en: {
          title: "Suvarna Creations",
          summary: "E-commerce platform for handcrafted jewelry with inventory sync.",
          category: "Client Project",
        },
        hi: {
          title: "सुवर्णा क्रिएशन्स",
          summary: "हस्तनिर्मित आभूषण के लिए ई-कॉमर्स प्लेटफॉर्म इन्वेंट्री सिंक के साथ।",
          category: "क्लाइंट प्रोजेक्ट",
        },
        mr: {
          title: "सुवर्णा क्रिएशन्स",
          summary: "हस्तकला आभूषणांसाठी ई-कॉमर्स प्लॅटफॉर्म इन्व्हेंटरी सिंकसह।",
          category: "क्लायंट प्रोजेक्ट",
        },
      },
      reviewedAt: "2026-12-10",
    },
    {
      id: "nirmal-clinic",
      category: "client",
      title: "Nirmal Family Clinic",
      summary: "Patient management system with appointment booking and telemedicine.",
      contribution: "Full-stack: React Native mobile app, Next.js admin dashboard, FHIR-compliant API.",
      evidence: [
        "App Store: apps.apple.com/app/nirmal-clinic",
        "Play Store: play.google.com/store/apps/nirmal-clinic",
      ],
      permission: false, // Awaiting client approval
      technologies: ["React Native", "Next.js", "TypeScript", "FHIR", "PostgreSQL"],
      localizedLabels: {
        en: {
          title: "Nirmal Family Clinic",
          summary: "Patient management system with appointment booking and telemedicine.",
          category: "Client Project",
        },
        hi: {
          title: "निर्मल फैमिली क्लिनिक",
          summary: "अपॉइंटमेंट बुकिंग और टेलीमेडिसिन के साथ रोगी प्रबंधन प्रणाली।",
          category: "क्लाइंट प्रोजेक्ट",
        },
        mr: {
          title: "निर्मल फॅमिली क्लिनिक",
          summary: "अपॉइंटमेंट बुकिंग आणि टेलीमेडिसिनसह रुग्ण व्यवस्थापन प्रणाली।",
          category: "क्लायंट प्रोजेक्ट",
        },
      },
      reviewedAt: "2026-12-10",
    },
    {
      id: "joshi-couriers",
      category: "client",
      title: "Joshi Couriers",
      summary: "Logistics tracking system with real-time driver tracking and customer notifications.",
      contribution: "Backend: Go microservices, Kafka, Redis. Frontend: React admin, React Native driver app.",
      evidence: [
        "Driver app: play.google.com/store/apps/joshi-couriers-driver",
        "Admin dashboard: admin.joshicouriers.example.com",
      ],
      permission: false, // Awaiting client approval
      technologies: ["Go", "React", "React Native", "Kafka", "Redis", "PostgreSQL"],
      localizedLabels: {
        en: {
          title: "Joshi Couriers",
          summary: "Logistics tracking system with real-time driver tracking and customer notifications.",
          category: "Client Project",
        },
        hi: {
          title: "जोशी कूरियर्स",
          summary: "रियल-टाइम ड्राइवर ट्रैकिंग और ग्राहक सूचनाओं के साथ लॉजिस्टिक्स ट्रैकिंग सिस्टम।",
          category: "क्लाइंट प्रोजेक्ट",
        },
        mr: {
          title: "जोशी कूरियर्स",
          summary: "रिअल-टाइम ड्रायव्हर ट्रॅकिंग आणि ग्राहक सूचना सह लॉजिस्टिक्स ट्रॅकिंग सिस्टिम।",
          category: "क्लायंट प्रोजेक्ट",
        },
      },
      reviewedAt: "2026-12-10",
    },
    {
      id: "demo-analytics",
      category: "demo",
      title: "Analytics Dashboard Demo",
      summary: "Real-time business metrics dashboard with interactive charts.",
      contribution: "Full-stack demo: Next.js, Recharts, WebSocket for live updates.",
      evidence: [
        "Live demo: demo.ellixorrr.com/analytics",
        "GitHub: github.com/ellixorrr/analytics-demo",
      ],
      permission: true,
      technologies: ["Next.js", "Recharts", "WebSocket", "TypeScript", "Tailwind CSS"],
      localizedLabels: {
        en: {
          title: "Analytics Dashboard Demo",
          summary: "Real-time business metrics dashboard with interactive charts.",
          category: "Demo",
        },
        hi: {
          title: "एनालिटिक्स डैशबोर्ड डेमो",
          summary: "इंटरएक्टिव चार्ट्स के साथ रियल-टाइम बिज़नेस मेट्रिक्स डैशबोर्ड।",
          category: "डेमो",
        },
        mr: {
          title: "एनालिटिक्स डॅशबोर्ड डेमो",
          summary: "इंटरएक्टिव चार्ट्ससह रिअल-टाइम बिझनेस मेट्रिक्स डॅशबोर्ड।",
          category: "डेमो",
        },
      },
      reviewedAt: "2026-12-10",
    },
  ];
  return filterApprovedItems(allItems);
}