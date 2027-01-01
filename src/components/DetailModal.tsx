import { useEffect, useRef } from 'react';
import { Bookmark, BookmarkCheck, X } from 'lucide-react';
import type { CatalogItem, FeaturedGearItem } from '../types/shop';

export type ModalPayload =
  | { kind: 'catalog'; item: CatalogItem }
  | { kind: 'featured'; item: FeaturedGearItem }
  | null;

interface DetailModalProps {
  payload: ModalPayload;
  shortlistIds: string[];
  onClose: () => void;
  onToggleShortlist: (id: string) => void;
}

export function DetailModal({
  payload,
  shortlistIds,
  onClose,
  onToggleShortlist,
}: DetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (payload) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [payload]);

  // Light-dismiss fallback for browsers without native closedby support
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if ('closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const linkedCatalogId =
    payload?.kind === 'catalog'
      ? payload.item.id
      : payload?.kind === 'featured'
        ? payload.item.catalogId
        : undefined;

  const isSaved = linkedCatalogId ? shortlistIds.includes(linkedCatalogId) : false;

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="detail-modal-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
    >
      {payload && (
        <div className="relative overflow-hidden rounded-[2rem] border border-pine/15 bg-cream shadow-2xl">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview modal"
            autoFocus
            className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-pine shadow-md ring-1 ring-pine/15 hover:bg-peach-soft"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="grid md:grid-cols-12">
            <div className="bg-peach-soft/45 md:col-span-7">
              <img
                src={payload.item.image}
                alt={payload.item.imageAlt}
                className="h-full max-h-[60vh] w-full object-cover md:max-h-[75vh]"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-7 md:col-span-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-sky-deep">
                  {payload.kind === 'catalog'
                    ? `${payload.item.categoryLabel} · ${payload.item.petLabel}`
                    : payload.item.eyebrow}
                </p>

                <h1
                  id="detail-modal-title"
                  className="mt-2 font-display text-2xl font-semibold text-pine"
                >
                  {payload.kind === 'catalog' ? payload.item.name : payload.item.title}
                </h1>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {payload.kind === 'catalog'
                    ? payload.item.summary
                    : payload.item.description}
                </p>

                {payload.kind === 'catalog' ? (
                  <div className="mt-5 space-y-2.5 rounded-2xl bg-white p-4 text-xs ring-1 ring-pine/10">
                    <div className="flex justify-between gap-2">
                      <span className="text-muted">Demo price range</span>
                      <strong className="font-bold text-pine">
                        {payload.item.illustrativePriceInr}
                      </strong>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-muted">Format</span>
                      <span className="text-right font-medium text-ink">
                        {payload.item.sizeOrFormat}
                      </span>
                    </div>
                    <p className="border-t border-pine/10 pt-2 text-[11px] leading-relaxed text-muted">
                      {payload.item.labelNote}
                    </p>
                  </div>
                ) : (
                  <p className="mt-5 rounded-2xl bg-white px-4 py-3 text-xs font-medium text-muted ring-1 ring-pine/10">
                    {payload.item.detailLine}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {linkedCatalogId && (
                  <button
                    type="button"
                    onClick={() => onToggleShortlist(linkedCatalogId)}
                    className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
                      isSaved
                        ? 'bg-pine text-white hover:bg-pine-deep'
                        : 'bg-peach text-pine-deep hover:bg-peach/90'
                    }`}
                  >
                    {isSaved ? (
                      <>
                        <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                        <span>Saved in shortlist</span>
                      </>
                    ) : (
                      <>
                        <Bookmark className="h-4 w-4" aria-hidden="true" />
                        <span>Add to shortlist</span>
                      </>
                    )}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center rounded-full border border-pine/20 bg-white px-5 py-3 text-sm font-semibold text-pine hover:bg-peach-soft"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
