export type ImageAsset = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
};

export type LinkItem = {
  label: string;
  href: string;
  description?: string;
};

export type FormField = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "date" | "textarea" | "file";
  placeholder?: string;
  required?: boolean;
};
