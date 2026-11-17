type SectionHeadingProps = {
  eyebrow?: string
  /** Optional id, so a section's aria-labelledby can point at this heading */
  id?: string
}

export default function SectionHeading({ eyebrow, id }: SectionHeadingProps) {
  if (!eyebrow) return null

  return (
    <div className="flex items-center gap-3">
      <p
        id={id}
        className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent sm:text-xs"
      >
        {eyebrow}
      </p>
    </div>
  )
}