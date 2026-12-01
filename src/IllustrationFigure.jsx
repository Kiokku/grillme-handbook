import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

export default function IllustrationFigure({ src, alt, caption, variant = 'inline' }) {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const dialogRef = useRef(null);
  const imgRef = useRef(null);
  const isBanner = variant === 'banner';

  useLayoutEffect(() => {
    const img = imgRef.current;
    setLoaded(Boolean(img && img.complete && img.naturalWidth > 0));
  }, [src]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    else if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => {
      d.returnValue = '';
      setOpen(false);
    };
    d.addEventListener('close', onClose);

    // Fallback for browsers without <dialog closedby="any"> support (e.g. Safari)
    let cleanupFallback = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const onClick = (event) => {
        if (event.target !== d) return;
        const rect = d.getBoundingClientRect();
        const isInside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!isInside) d.close();
      };
      d.addEventListener('click', onClick);
      cleanupFallback = () => d.removeEventListener('click', onClick);
    }
    return () => {
      d.removeEventListener('close', onClose);
      cleanupFallback();
    };
  }, []);

  if (!src) return null;

  return (
    <figure className={`illus-figure${isBanner ? ' is-banner' : ''}`}>
      <button
        type="button"
        className={`illus-frame-btn${loaded ? ' is-loaded' : ' is-loading'}`}
        onClick={() => setOpen(true)}
        aria-label={`放大查看插图：${alt}`}
      >
        <img
          key={src}
          ref={imgRef}
          src={src}
          alt={alt}
          width={1376}
          height={768}
          className="illus-img"
          loading={isBanner ? undefined : 'lazy'}
          fetchPriority={isBanner ? 'high' : undefined}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
        />
      </button>
      {caption && <figcaption className="illus-caption">{caption}</figcaption>}

      <dialog ref={dialogRef} className="illus-dialog" closedby="any" aria-label={alt}>
        <div className="illus-dialog-bar">
          <span>{alt}</span>
          <button
            type="button"
            className="icon-close-btn"
            onClick={() => setOpen(false)}
            aria-label="关闭大图预览"
          >
            <X size={16} />
          </button>
        </div>
        <div className="illus-dialog-stage">
          <img
            key={src}
            src={src}
            alt={alt}
            width={1376}
            height={768}
            className="illus-dialog-img"
            loading="lazy"
            fetchPriority="low"
          />
        </div>
        {caption && <p className="illus-dialog-caption">{caption}</p>}
      </dialog>
    </figure>
  );
}
