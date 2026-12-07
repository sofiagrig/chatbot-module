import Link from "next/link";
import { t } from "@/i18n";
import type { User } from "@/lib/auth";

/** The network's portal (פורטל ארגוני), where staff choose between the modules. */
const PORTAL_URL = process.env.PORTAL_URL?.trim() || "https://crm.shinaim.net";

function PortalLink({ className }: { className: string }) {
  return (
    <a href={PORTAL_URL} className={`inline-flex items-center gap-1.5 ${className}`}>
      {/* Points right: "back" in a right-to-left page. */}
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
      {t("nav.portal")}
    </a>
  );
}

/** Top bar with the module name and navigation; admins also see the management screens. */
export function AppShell({ user, children }: { user: User; children: React.ReactNode }) {
  const link = "rounded-md px-3 py-2 text-sm font-medium text-nav-fg no-underline hover:bg-nav-active hover:text-nav-fg-active";
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="bg-nav text-nav-fg">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
          <PortalLink className={`${link} border border-nav-active`} />
          <div className="flex flex-col">
            <span className="text-base font-bold text-nav-fg-active">{t("app.module")}</span>
            <span className="text-xs text-nav-muted">{t("app.name")}</span>
          </div>
          <nav aria-label={t("nav.mainNav")} className="flex flex-wrap gap-1">
            <Link href="/" className={link}>
              {t("nav.chat")}
            </Link>
            {user.role === "admin" && (
              <>
                <Link href="/admin/documents" className={link}>
                  {t("nav.documents")}
                </Link>
                <Link href="/admin/usage" className={link}>
                  {t("nav.usage")}
                </Link>
                <Link href="/admin/style" className={link}>
                  {t("nav.style")}
                </Link>
              </>
            )}
          </nav>
          <span className="ms-auto text-xs text-nav-muted" dir="ltr">
            {user.email}
          </span>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-6">{children}</main>
    </div>
  );
}

export function NoAccess({ message }: { message?: string }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-2 px-4">
      <h1 className="text-2xl font-bold">{t("noAccess.title")}</h1>
      <p className="text-muted">{message ?? t("noAccess.body")}</p>
      <PortalLink className="mt-2 text-sm font-medium" />
    </main>
  );
}
