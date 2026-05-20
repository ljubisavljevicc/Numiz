export interface NumistaTypeSummary {
  id: number;
  title: string;
  category: "coin" | "banknote" | "exonumia";
  issuer: { code: string; name: string };
  min_year: number | null;
  max_year: number | null;
  obverse_thumbnail?: string;
  reverse_thumbnail?: string;
  object_type?: { id: number; name: string };
}

export interface NumistaSearchResponse {
  count: number;
  types: NumistaTypeSummary[];
}

export interface NumistaTypeDetail {
  id: number;
  url: string;
  title: string;
  category: "coin" | "banknote" | "exonumia";
  object_type?: { id: number; name: string };
  issuer: { code: string; name: string };
  min_year: number | null;
  max_year: number | null;
  value?: {
    text: string;
    numeric_value: number;
    currency?: { id: number; name: string; full_name: string };
  };
  composition?: { text: string };
  size?: number;
  weight?: number;
  thickness?: number;
  shape?: string;
  technique?: { text: string };
  obverse?: {
    description?: string;
    lettering?: string;
    picture?: string;
    thumbnail?: string;
    picture_copyright?: string;
    picture_license_name?: string;
  };
  reverse?: {
    description?: string;
    lettering?: string;
    picture?: string;
    thumbnail?: string;
    picture_copyright?: string;
    picture_license_name?: string;
  };
  tags?: string[];
  comments?: string;
  related_types?: Array<{ id: number; title: string; category: string }>;
  demonetization?: { is_demonetized: boolean };
  ruler?: Array<{ id: number; name: string }>;
}
