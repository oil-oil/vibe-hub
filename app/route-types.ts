import type { ReactNode } from "react";

export interface LocalePageProps {
  params: Promise<{ locale: string }>;
}

export interface LocaleLayoutProps extends LocalePageProps {
  children: ReactNode;
}

export interface MacroPageProps {
  params: Promise<{ locale: string; macro: string }>;
}

export interface EntryPageProps {
  params: Promise<{ locale: string; id: string }>;
}

export interface IdRouteContext {
  params: Promise<{ id: string }>;
}
