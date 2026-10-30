type SectionHeadingProps = {
  id: string
  title: string
  eyebrow?: string
}

export default function SectionHeading({
  id,
  title,
  eyebrow,
}: SectionHeadingProps) {
  return (
    <div>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl"
      >
        {title}
      </h2>
    </div>
  )
}
