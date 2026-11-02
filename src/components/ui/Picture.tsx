import Image from "next/image";

/**
 * A picture tile. The photographs are all desaturated to one grade, so the
 * page reads as one set of pictures rather than a stock mixture. Brand
 * illustrations pass `grayscale={false}` to keep their colour, `fit="contain"`
 * so their lettering is never cropped away, and a black tile so the letterbox
 * blends with the artwork.
 */
export function Picture({
  src,
  alt,
  width,
  height,
  className = "",
  tileClassName = "bg-graphite",
  grayscale = true,
  fit = "cover",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  tileClassName?: string;
  grayscale?: boolean;
  fit?: "cover" | "contain";
}) {
  const fitClass = fit === "contain" ? "object-contain" : "object-cover";

  return (
    <div className={`overflow-hidden rounded-lg ${tileClassName} ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={`h-full w-full ${fitClass} ${grayscale ? "grayscale" : ""}`}
      />
    </div>
  );
}
