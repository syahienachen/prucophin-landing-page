import Image from "next/image";

/**
 * The one moving picture on the site: a short loop of the brand's own
 * "Our Expertise" board, in which the service cards arrive one by one beside
 * the mascot. The square cut belongs to the hero, whose tile is close to a
 * square; the landscape cut belongs to the panels that run across the inner
 * pages.
 *
 * The film is fitted rather than cropped, because the composition is one
 * piece — the title, the cards and the mascot belong together, and cutting
 * them apart leaves a mascot with no feet.
 *
 * The two films are cut differently. The square one carries its own ground,
 * so it keeps the tile's graphite. The landscape one is cut with alpha and
 * has no ground of its own, so it stands directly on the page and the tile
 * behind it is left clear.
 *
 * A visitor who prefers reduced motion reads the still frame instead.
 */
const FILMS = {
  square: {
    src: "/images/video-persegi.webm",
    poster: "/images/video-persegi-poster.jpg",
    alt: "PRUCOPHIN's services board, animated: six service cards arriving beside the mascot",
    width: 960,
    height: 960,
    ground: "bg-graphite",
    /*
      A square film wants a square tile, so the tile takes the film's shape
      rather than the shape of the page. On a desktop the tile is a cell of
      the board and takes its height from the row; there the film is fitted
      to that height and the spare width is left as the tile's own tone.
    */
    shape: "aspect-square w-full md:max-w-[26rem] md:mx-auto lg:max-w-none lg:aspect-auto",
  },
  landscape: {
    src: "/images/video-landscape-no-background.webm",
    poster: "/images/video-landscape-poster.png",
    alt: "PRUCOPHIN's services board, animated: six service cards arriving beside the mascot",
    width: 1280,
    height: 720,
    ground: "bg-transparent",
    /*
      The band used to run the full width of the page, which left the film
      holding two fifths of it and the rest empty. The panel now holds the
      film's own shape and is centred, so the board is read whole.
    */
    shape: "aspect-video w-full max-w-4xl mx-auto",
  },
} as const;

export function MovingPicture({
  className = "",
  variant = "landscape",
}: {
  className?: string;
  variant?: keyof typeof FILMS;
}) {
  const film = FILMS[variant];

  return (
    <div
      className={`relative overflow-hidden rounded-lg ${film.ground} ${film.shape} ${className}`}
    >
      <video
        className="motion-loop absolute inset-0 h-full w-full object-contain"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={film.poster}
        aria-hidden="true"
      >
        <source src={film.src} type="video/webm" />
      </video>
      <Image
        className="motion-still absolute inset-0 h-full w-full object-contain"
        src={film.poster}
        alt={film.alt}
        width={film.width}
        height={film.height}
      />
    </div>
  );
}
