import { WarningCircle, Package } from '@phosphor-icons/react';
import Button from './Button';

export function EmptyState({
  title = 'No items available',
  description = 'Content will appear here once published.',
  actionLabel,
  actionTo,
  onAction,
}) {
  return (
    <div className="rounded-2xl border border-[#224229]/15 bg-white px-6 py-14 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F8F4E3] text-[#FF6F61]">
        <Package size={24} weight="regular" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-xl font-semibold text-[#224229]">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#252A24]/75 sm:text-base">
        {description}
      </p>
      {actionLabel && (actionTo || onAction) ? (
        <div className="mt-6">
          {actionTo ? (
            <Button to={actionTo} variant="primary" size="sm">
              {actionLabel}
            </Button>
          ) : (
            <Button onClick={onAction} variant="primary" size="sm">
              {actionLabel}
            </Button>
          )}
        </div>
      ) : null}
    </div>
  );
}

export function ErrorState({
  title = 'Something went wrong',
  description = 'We could not load the requested content.',
  actionLabel,
  actionTo,
  onRetry,
}) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-[#224229]/20 bg-white px-6 py-14 text-center"
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F8F4E3] text-[#FF6F61]">
        <WarningCircle size={24} weight="regular" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-xl font-semibold text-[#224229]">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#252A24]/80 sm:text-base">
        {description}
      </p>
      {actionLabel && (actionTo || onRetry) ? (
        <div className="mt-6">
          {actionTo ? (
            <Button to={actionTo} variant="primary" size="sm">
              {actionLabel}
            </Button>
          ) : (
            <Button onClick={onRetry} variant="primary" size="sm">
              {actionLabel}
            </Button>
          )}
        </div>
      ) : null}
    </div>
  );
}
