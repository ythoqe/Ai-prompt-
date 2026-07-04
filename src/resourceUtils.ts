/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const CATEGORY_TYPES: Record<string, "prompt" | "resource"> = {
  "fundamental-logic": "prompt",
  "decision-risk": "prompt",
  "problem-innovation": "prompt",
  "debate-perspectives": "prompt",
  "critical-life": "prompt",
  "english-learning": "prompt",
  "excel-mastery": "prompt",
  "home-income": "prompt",
  "marketing-seo": "resource",
  "ai-seo-tools": "resource",
  "tools-resume": "resource",
  "text-optimization": "prompt",
  "canva-digital-products": "resource",
  "image-generation": "prompt",
  "social-media-growth": "prompt",
  "free-resources": "resource",
  "market-research": "prompt",
  "ai-alternatives": "resource",
  "life-fitness": "prompt",
  "grok-hustle": "prompt",
  "facebook-viral": "resource",
  "alex-hormozi": "prompt",
  "ai-tools-list": "resource",
};

export interface ExtractedLink {
  label: string;
  url: string;
  type: "drive" | "sheet" | "youtube" | "web";
}

export function extractUrlsAndLabels(text: string): ExtractedLink[] {
  if (!text) return [];
  const lines = text.split("\n");
  const links: ExtractedLink[] = [];
  const urlRegex = /(https?:\/\/[^\s]+)/g;

  lines.forEach((line) => {
    const urlMatches = line.match(urlRegex);
    if (urlMatches) {
      urlMatches.forEach((url) => {
        // Clean trailing punctuation
        const cleanUrl = url.replace(/[),;.\s]+$/, "");
        
        // Determine type based on URL
        let type: "drive" | "sheet" | "youtube" | "web" = "web";
        if (cleanUrl.includes("drive.google.com")) {
          type = "drive";
        } else if (cleanUrl.includes("docs.google.com/spreadsheets") || cleanUrl.includes("sheets")) {
          type = "sheet";
        } else if (cleanUrl.includes("youtube.com") || cleanUrl.includes("youtu.be")) {
          type = "youtube";
        }

        // Try to get a readable label
        let label = "ভিজিট করুন";
        
        // Match specific common label patterns:
        // Pattern 1: Link 01 (Label Name): http...
        const parenMatch = line.match(/(?:Link\s*\d*\s*)?\(([^)]+)\)/i);
        if (parenMatch && parenMatch[1]) {
          label = parenMatch[1].trim();
        } else {
          // Fallback: look at text before http
          const parts = line.split("http");
          if (parts[0]) {
            const cleanPrefix = parts[0]
              .replace(/Link\s*\d*\s*/i, "") // remove Link XX
              .replace(/[:\-()（）]/g, "")    // remove colons/parentheses
              .trim();
            if (cleanPrefix.length > 3 && cleanPrefix.length < 80) {
              label = cleanPrefix;
            }
          }
        }

        // Clean label if it is too generic or long
        if (label.toLowerCase() === "http" || label.toLowerCase() === "https" || label.length > 80) {
          label = "ভিজিট করুন";
        }

        // Prevent exact duplicates of cleanUrl
        if (!links.some(l => l.url === cleanUrl)) {
          links.push({ label, url: cleanUrl, type });
        }
      });
    }
  });

  return links;
}
