'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { iconButtonClass, selectableClass } from '@/components/ui/Button';
import { GalleryImage } from '@/types';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export function ProjectGallery({ images }: { images: GalleryImage[] }) {
  const { lang, t } = useLanguage();
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const isOpen = index !== null;
  const current = isOpen ? images[index] : null;
  const hasMany = images.length > 1;

  const step = (offset: number) =>
    setIndex((i) => (i === null ? null : (i + offset + images.length) % images.length));

  // showModal() keeps focus inside and handles Escape.
  useEffect(() => {
    if (isOpen) dialogRef.current?.showModal();
  }, [isOpen]);

  const close = () => dialogRef.current?.close();

  const onClose = () => {
    setIndex(null);
    triggerRef.current?.focus();
  };

  const rows: GalleryImage[][] = [];
  for (let i = 0; i < images.length; i += 2) rows.push(images.slice(i, i + 2));

  return (
    <>
      <div className="flex flex-col gap-4">
        {rows.map((row, rowIndex) => (
          <div key={row[0].src} className="flex flex-col gap-4 sm:flex-row sm:items-start">
            {row.map((image, column) => (
              <button
                key={image.src}
                type="button"
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setIndex(rowIndex * 2 + column);
                }}
                aria-label={`${t.projectDetail.openImage}: ${image.alt[lang]}`}
                // Growing by aspect ratio gives both images in a row the same height without cropping.
                style={{ '--ratio': image.width / image.height } as React.CSSProperties}
                className="overflow-hidden rounded-lg border border-line transition-colors hover:border-accent active:border-accent-hover sm:min-w-0 sm:[flex:var(--ratio)_1_0%]"
              >
                <Image
                  src={image.src}
                  alt={image.alt[lang]}
                  width={image.width}
                  height={image.height}
                  sizes="(max-width: 640px) 100vw, 800px"
                  className="h-auto w-full"
                />
              </button>
            ))}
          </div>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={t.projectDetail.gallery}
        onClose={onClose}
        onClick={(e) => {
          if (!(e.target as Element).closest('button, img')) close();
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') step(-1);
          if (e.key === 'ArrowRight') step(1);
        }}
        className="h-dvh max-h-none w-screen max-w-none bg-bg text-text"
      >
        {current && index !== null && (
          <div className="flex h-full flex-col gap-4 p-4">
            <div className="flex items-start justify-between gap-4">
              <p aria-live="polite" className="py-2 text-ui">
                {current.alt[lang]}
              </p>
              <button
                type="button"
                onClick={close}
                className={iconButtonClass}
                aria-label={t.projectDetail.closeGallery}
                title={t.projectDetail.closeGallery}
              >
                <X size={20} aria-hidden />
              </button>
            </div>

            {/* Previous and next sit beside the image, or below it on small screens. */}
            <div className="grid min-h-0 flex-1 grid-cols-[auto_1fr_auto] grid-rows-[1fr_auto] items-center gap-4">
              {hasMany && (
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className={`${iconButtonClass} col-start-1 row-start-2 md:row-start-1`}
                  aria-label={t.projectDetail.previousImage}
                  title={t.projectDetail.previousImage}
                >
                  <ChevronLeft size={20} aria-hidden />
                </button>
              )}

              <div className="relative col-span-3 col-start-1 row-start-1 h-full md:col-span-1 md:col-start-2">
                {/* The image is only as large as it looks, so clicking the space around it closes the viewer. */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <Image
                    key={current.src}
                    src={current.src}
                    alt={current.alt[lang]}
                    width={current.width}
                    height={current.height}
                    sizes="100vw"
                    loading="eager"
                    className="h-auto max-h-full w-auto max-w-full"
                  />
                </div>
              </div>

              {hasMany && (
                <>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    className={`${iconButtonClass} col-start-3 row-start-2 md:row-start-1`}
                    aria-label={t.projectDetail.nextImage}
                    title={t.projectDetail.nextImage}
                  >
                    <ChevronRight size={20} aria-hidden />
                  </button>
                  <div className="col-start-2 row-start-2 flex flex-wrap justify-center tabular-nums">
                    {images.map((image, i) => (
                      <button
                        key={image.src}
                        type="button"
                        onClick={() => setIndex(i)}
                        aria-label={`${t.projectDetail.showImage} ${i + 1}`}
                        aria-current={i === index ? 'true' : undefined}
                        className={`${selectableClass(i === index)} min-w-11 justify-center`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
