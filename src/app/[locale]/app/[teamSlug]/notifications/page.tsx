import { notFound } from "next/navigation";

import { TeamNotificationsClient } from "@/components/dashboard/team-notifications-client";
import { canManageTeam } from "@/lib/dashboard/permissions";
import { getDashboardTeamContext } from "@/lib/dashboard/server";
import { resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

interface TeamNotificationsPageProps {
  params: Promise<{
    locale: string;
    teamSlug: string;
  }>;
}

export async function generateMetadata({ params }: TeamNotificationsPageProps) {
  const { locale } = await params;
  const resolvedLocale = resolveLocale(locale);
  const messages = getMessages(resolvedLocale);

  return {
    title: messages.teamManagement.notifications.title,
  };
}

export default async function TeamNotificationsPage({
  params,
}: TeamNotificationsPageProps) {
  const { locale, teamSlug } = await params;
  const resolvedLocale = resolveLocale(locale);
  const messages = getMessages(resolvedLocale);
  const context = await getDashboardTeamContext(teamSlug);

  if (
    !context ||
    !canManageTeam(context.activeTeam.membershipRole, context.user.systemRole)
  ) {
    notFound();
  }

  return (
    <TeamNotificationsClient
      locale={resolvedLocale}
      messages={messages}
      teamId={context.activeTeam.id}
      teamSlug={teamSlug}
      currentUserId={context.user.id}
    />
  );
}
