export type Category = "fashion" | "bags" | "accessories" | "sportswear" | "luxury";

export type CommissionType = "recurring" | "one-time" | "hybrid";

export interface AffiliateProgram {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  category: Category;
  commission: string;
  commissionValue: string;
  commissionType: CommissionType;
  cookieDuration: string;
  payoutThreshold: string;
  payoutMethods: string[];
  requirements: string;
  pros: string[];
  cons: string[];
  featured: boolean;
  index: string;
}