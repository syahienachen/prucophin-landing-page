const PAIRS = [
  { pair: "PRU", colour: "bg-innovation-orange" },
  { pair: "CO", colour: "bg-flame-red" },
  { pair: "PH", colour: "bg-deep-red" },
  { pair: "IN", colour: "bg-soft-white" },
];

const LETTER_SIZE =
  "text-[clamp(1.5rem,6vw,2.25rem)] md:text-[clamp(2rem,4vw,3.25rem)]";

const CODE_SIZE =
  "text-[clamp(1.25rem,5vw,2rem)] md:text-[clamp(1.5rem,3vw,2.5rem)]";

export function LetterBoard({
  code,
  variant,
}: {
  code: string;
  variant: "missing" | "fault";
}) {
  const letters = PAIRS.flatMap((group) =>
    group.pair.split("").map((letter) => ({ letter, colour: group.colour })),
  );

  const status =
    variant === "missing"
      ? { colour: "bg-pure-black", ink: "text-innovation-orange" }
      : { colour: "bg-flame-red", ink: "text-pure-black" };

  return (
    <div className="grid h-full min-h-[220px] grid-cols-5 grid-rows-2 gap-2">
      {letters.map((item, index) => (
        <div
          key={`${item.letter}-${index}`}
          className={`tile-set flex items-center justify-center font-display font-extrabold leading-none tracking-tight text-graphite ${LETTER_SIZE} ${item.colour}`}
          style={{ animationDelay: `${index * 45}ms` }}
        >
          {item.letter}
        </div>
      ))}
      <div
        className={`tile-set flex items-center justify-center font-display font-extrabold leading-none tracking-tight ${CODE_SIZE} ${status.colour} ${status.ink}`}
        style={{ animationDelay: `${letters.length * 45}ms` }}
      >
        {code}
      </div>
    </div>
  );
}
