import { useTranslation } from 'react-i18next'
import { QR_SIZE, qrPattern } from '../../lib/qrPattern'
import { LogoMark } from './Logo'

interface TicketStubProps {
  title: string
  address: string
  /** Already formatted, for example "sáb 17 oct". Shown above the times when set. */
  dateLabel?: string
  /** Already formatted in Mexico City time. */
  startLabel: string
  endLabel: string
  plate: string
  spotLabel: string
  code: string
}

/** QR-looking square from the code. Demo only (see lib/qrPattern); the code is printed below. */
function QrCode({ code }: { code: string }) {
  const grid = qrPattern(code)
  return (
    <svg
      viewBox={`-2 -2 ${QR_SIZE + 4} ${QR_SIZE + 4}`}
      className="size-44 rounded-control bg-white"
      shapeRendering="crispEdges"
      aria-hidden
    >
      {grid.flatMap((row, r) =>
        row.map((dark, c) =>
          dark ? (
            <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" className="fill-ink" />
          ) : null,
        ),
      )}
    </svg>
  )
}

/**
 * The brand's signature object: a reservation as an event ticket with a perforated stub.
 * Each half cuts its own corners, so the notches always sit exactly on the tear line.
 */
export function TicketStub({
  title,
  address,
  dateLabel,
  startLabel,
  endLabel,
  plate,
  spotLabel,
  code,
}: TicketStubProps) {
  const { t } = useTranslation()
  return (
    <article aria-label={title} className="drop-shadow-[0_4px_16px_rgb(8_18_48_/_0.12)]">
      <div className="ticket-top rounded-t-surface bg-primary text-white">
        <div className="flex items-start gap-3 p-5 pb-5">
          <LogoMark className="size-12 shrink-0" />
          <div className="min-w-0">
            <h3 className="line-clamp-2 font-display text-title font-bold leading-tight">
              {title}
            </h3>
            <p className="text-caption text-signal-200">{address}</p>
          </div>
        </div>

        {dateLabel && (
          <p className="px-5 pb-3 text-caption font-semibold text-signal-200">{dateLabel}</p>
        )}
        <dl className="grid grid-cols-2 gap-x-4 gap-y-4 px-5 pb-8">
          <div>
            <dt className="text-caption text-signal-200">{t('ticket.entry')}</dt>
            <dd className="font-display text-headline font-bold tabular-nums">{startLabel}</dd>
          </div>
          <div>
            <dt className="text-caption text-signal-200">{t('ticket.until')}</dt>
            <dd className="font-display text-headline font-bold tabular-nums">{endLabel}</dd>
          </div>
          <div>
            <dt className="text-caption text-signal-200">{t('ticket.plate')}</dt>
            <dd className="font-semibold tabular-nums">{plate}</dd>
          </div>
          <div>
            <dt className="text-caption text-signal-200">{t('ticket.spot')}</dt>
            <dd className="font-semibold">{spotLabel}</dd>
          </div>
        </dl>
      </div>

      <div className="ticket-bottom relative rounded-b-surface bg-surface px-5 pb-5 pt-7 text-ink">
        <span
          aria-hidden
          className="absolute inset-x-6 top-0 border-t-2 border-dashed border-control"
        />
        <div className="flex flex-col items-center gap-3">
          <QrCode code={code} />
          <p className="text-center">
            <span className="block text-caption text-ink-muted">{t('ticket.code')}</span>
            <span className="font-display text-title font-bold tracking-[0.18em] tabular-nums">
              {code}
            </span>
          </p>
        </div>
      </div>
    </article>
  )
}
