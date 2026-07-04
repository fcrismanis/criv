"use client";

type CalEmbedProps = {
  calLink: string;
};

export function CalEmbed({ calLink }: CalEmbedProps) {
  const src = `https://cal.com/${calLink}?embed=true&theme=dark`;

  return (
    <div className="mx-auto mt-10 h-[720px] w-full max-w-4xl overflow-hidden rounded-2xl border border-border">
      <iframe
        src={src}
        title="Agendar conversa com a CRIV"
        className="h-full w-full"
        frameBorder="0"
      />
    </div>
  );
}
