type SectionHeadingProps = {
  eyebrow?: string
}

export default function SectionHeading({
  eyebrow,
}: SectionHeadingProps) {
  return (
    <div>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent sm:text-sm">

          {eyebrow}
        </p>
      )}
   
    </div>
  )
}
