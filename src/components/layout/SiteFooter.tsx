import { Container } from '@/components/ui/Container'
import { footer, formatCopy } from '@/content'

/**
 * Site footer (FR-FTR-01, COMPONENT_VISUAL_SPEC §23, Phase 11.5): only the copyright line and
 * the credit, on one line with a dot between them where they fit (owner decisions 2026-11-05 and
 * 2026-12-27; the social links live in About and Contact). The year is computed at build time. Bottom padding keeps the text clear of the back-to-top button.
 */
export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="mt-10 border-t border-line">
      <Container className="flex flex-wrap items-center gap-x-2.5 gap-y-1 pt-9 pb-[calc(48px+env(safe-area-inset-bottom,0px))] text-small">
        <p data-reveal="">{formatCopy(footer.copyrightTemplate, { year })}</p>
        <span aria-hidden="true" data-reveal="" className="hidden sm:inline">
          ·
        </span>
        <p data-reveal="">{footer.credit}</p>
      </Container>
    </footer>
  )
}
