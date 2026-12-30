export interface FrontMatter {
  title: string;
  date: string;
  description?: string;
  slug?: string;
  image?: string;
  author?: string;
  updated?: Date;
  [key: string]: unknown;
}

export interface PostData {
  slug: string;
  frontMatter: FrontMatter;
}

export interface GetContentParams {
  slug: string;
  locale: string;
  type: 'content' | 'posts';
}

export interface ContentResult {
  content: string;
  frontMatter: FrontMatter;
}

export interface SalaryCurrency {
  symbol: string;
  value: string;
}

export interface Tract {
  id: string;
  from: number;
  to: number | null;
  percentage: number;
}

export interface TractWithDeductible extends Tract {
  deductible: number;
}

export interface CalculatorConfig {
  periodBegins: string;
  periodEnds: string;
  socialSecurityTax: number;
  sourceLink: string;
  taxCredits: {
    child: number;
    spouse: number;
  };
}

export interface CalculatorData {
  salaryCurrencies: SalaryCurrency[];
  tracts: Tract[];
  config: CalculatorConfig;
}

export interface Deductions {
  familyCredits: number;
  incomeTax: number;
  netSalary: number;
  percentageRetained: number;
  socialSecurity: number;
  total: number;
  tracts: TractWithDeductible[];
}

export interface GTagEventParams {
  action: string;
  category: string;
  label: string;
  value: number;
}
