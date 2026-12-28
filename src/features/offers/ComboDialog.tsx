"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Bookmark, Check, X } from "lucide-react";
import { type ComboId, type ComboPairing } from "@/data/combos";
import { getLenisInstance } from "@/lib/lenis";

interface ComboDialogProps {
  combo: ComboPairing | null;
  isSaved: boolean;
  onToggleSave: (id: ComboId) => void;
  onClose: () => void;
}

/**
 * Accessible native <dialog> for inspecting a concept pairing,
 * toggling saved state, and restoring Lenis scroll & trigger focus on close.
 */
export function ComboDialog({
  combo,
  isSaved,
  onToggleSave,
  onClose,
}: ComboDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (combo) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const lenis = getLenisInstance();
      lenis?.stop();

      if (!dialog.open) {
        dialog.showModal();
      }
      closeBtnRef.current?.focus({ preventScroll: true });

      return () => {
        if (dialog.open) {
          dialog.close();
        }
        document.body.style.overflow = prevOverflow;
        lenis?.start();
      };
    } else if (dialog.open) {
      dialog.close();
    }
  }, [combo]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={combo ? `combo-dialog-title-${combo.id}` : undefined}
      aria-describedby={combo ? `combo-dialog-desc-${combo.id}` : undefined}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="m-auto w-[min(92vw,680px)] rounded-[30px] border-0 bg-[#FFF5E7] p-0 text-[#071638] shadow-[0_30px_80px_rgba(7,22,56,0.34)] backdrop:bg-[#071638]/55 backdrop:backdrop-blur-[3px] focus:outline-none"
    >
      {combo && (
        <div className="relative p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF087A]">
                WHAT&apos;S INCLUDED
              </p>
              <h3
                id={`combo-dialog-title-${combo.id}`}
                className="mt-1 font-hero text-[clamp(30px,4vw,44px)] font-normal leading-[0.98] text-[#071638]"
              >
                {combo.title}
              </h3>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full bg-white text-[#071638] shadow-sm transition-colors hover:bg-[#FF087A] hover:text-white focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-2"
            >
              <X className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
            </button>
          </div>

          <p
            id={`combo-dialog-desc-${combo.id}`}
            className="mt-2 font-sans text-[15px] font-medium leading-relaxed text-[#071638]/80 sm:text-base"
          >
            {combo.pairingSummary}
          </p>

          {(combo.price || combo.savings) && (
            <div className="mt-4 inline-flex flex-wrap items-center gap-2.5 rounded-full bg-white/90 px-4 py-1.5 shadow-xs">
              {combo.price && (
                <span className="font-display text-lg font-bold text-[#071638]">
                  {combo.price}
                </span>
              )}
              {combo.originalPrice && (
                <span className="font-sans text-sm font-medium text-[#071638]/50 line-through">
                  {combo.originalPrice}
                </span>
              )}
              {combo.savings && (
                <span className="rounded-full bg-[#FF087A]/12 px-2.5 py-0.5 font-sans text-xs font-bold text-[#FF087A]">
                  {combo.savings}
                </span>
              )}
            </div>
          )}

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {combo.items.map((item) => (
              <div
                key={item.name}
                className="flex flex-col items-center rounded-[22px] bg-white/85 px-4 py-5 text-center shadow-[0_8px_24px_rgba(7,22,56,0.06)]"
              >
                <div className="relative flex h-[170px] w-[140px] items-center justify-center">
                  <Image
                    src={item.src}
                    alt={item.name}
                    width={item.width}
                    height={item.height}
                    loading="eager"
                    decoding="sync"
                    sizes="140px"
                    className="h-auto max-h-[164px] w-full object-contain drop-shadow-[0_12px_16px_rgba(7,22,56,0.16)]"
                  />
                </div>
                <p className="mt-3 font-display text-[19px] font-bold leading-snug text-[#071638]">
                  {item.name}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              aria-pressed={isSaved}
              onClick={() => onToggleSave(combo.id)}
              className={`inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2.5 rounded-full px-6 font-sans text-[15px] font-bold transition-[transform,background-color,color] duration-250 focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-2 active:scale-[0.97] ${
                isSaved
                  ? "bg-[#FF087A] text-white hover:bg-[#e3006b]"
                  : "bg-[#071638] text-white hover:bg-[#142758]"
              }`}
            >
              {isSaved ? (
                <Check className="h-4 w-4" strokeWidth={2.75} aria-hidden="true" />
              ) : (
                <Bookmark className="h-4 w-4" strokeWidth={2.3} aria-hidden="true" />
              )}
              <span>{isSaved ? "Saved combo" : "Save combo"}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-full border-2 border-[#071638]/20 bg-white px-6 font-sans text-[15px] font-bold text-[#071638] transition-colors hover:border-[#071638] focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-2"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
