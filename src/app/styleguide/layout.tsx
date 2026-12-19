import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Liquid Glass Styleguide",
  description: "Internal design token and glass material workbench for Immortal Tattoos.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "/styleguide",
  },
};

export default function StyleguideLayout({ children }: { children: React.ReactNode }) {
  return children;
}
