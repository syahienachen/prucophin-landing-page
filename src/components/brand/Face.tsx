import Image from "next/image";

/*
  The brand face: the icon that sits beside the wordmark. Its four colours
  are fixed in the artwork, so it is served from the asset file rather than
  drawn from the theme tokens the way the old mark was.
*/
export function Face({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/ikon-wajah.svg"
      alt=""
      width={234}
      height={194}
      className={className}
    />
  );
}
