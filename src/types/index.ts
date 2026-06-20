// src/types/index.ts
export type Service = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
};

export type PortfolioItem = {
  title: string;
  category: string;
  technique: string;
  description: string;
  image?: string;
};

export type WhyChooseUsItem = {
  title: string;
  description: string;
};

export type OrderFlowItem = {
  step: string;
  title: string;
  description: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};