import { reportErrorHref } from "@/lib/report-error";
import { cn } from "@/lib/utils";

/** "Report an error on this page": a plain mailto link shown next to a page's date line. */
export function ReportErrorLink({ title, path, className }: { title: string; path: string; className?: string }) {
  return (
    <p className={cn("mt-2 text-xs text-muted-foreground", className)}>
      <a href={reportErrorHref(title, path)} className="underline underline-offset-4 hover:text-foreground">
        Report an error on this page
      </a>
    </p>
  );
}
