import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireChatGPTUser } from "../chatgpt-auth";
import AnalyticsDashboard from "./dashboard-client";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Traffic Studio | Old Soul Gem",
  description: "Private traffic and shopping analytics for Old Soul Gem.",
  robots: { index: false, follow: false },
};

const ADMIN_EMAIL = "wiseguyevents007@gmail.com";

export default async function AnalyticsPage() {
  const user = await requireChatGPTUser("/analytics");
  if (user.email.toLowerCase() !== ADMIN_EMAIL) notFound();

  return <AnalyticsDashboard />;
}
