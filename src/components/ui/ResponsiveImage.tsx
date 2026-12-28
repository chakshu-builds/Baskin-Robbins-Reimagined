import Image, { type ImageProps } from "next/image";

interface ResponsiveImageProps extends Omit<ImageProps, "alt"> {
  alt: string;
  aspectClass?: string;
  roundedClass?: string;
  containerClassName?: string;
}

/**
 * Wrapper around `next/image` with explicit aspect ratio stability
 * to prevent layout shifts (CLS) and enforce consistent responsive sizing.
 */
export function ResponsiveImage({
  alt,
  aspectClass = "aspect-[4/3]",
  roundedClass = "rounded-[var(--radius-card)]",
  containerClassName = "",
  className = "",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  ...props
}: ResponsiveImageProps) {
  return (
    <div
      className={`relative w-full overflow-hidden ${aspectClass} ${roundedClass} ${containerClassName}`}
    >
      <Image
        alt={alt}
        fill
        sizes={sizes}
        className={`object-cover ${className}`}
        {...props}
      />
    </div>
  );
}
