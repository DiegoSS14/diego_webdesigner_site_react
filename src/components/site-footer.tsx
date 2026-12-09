export function SiteFooter() {
  const instagramUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim();
  const linkedinUrl = process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim();
  const dribbbleUrl = process.env.NEXT_PUBLIC_DRIBBBLE_URL?.trim();
  const location = process.env.NEXT_PUBLIC_LOCATION?.trim();

  return (
    <footer className="border-t border-[#47464b] bg-dark text-[#c8c5cb]">
      <div className="mx-auto grid min-h-28 w-[calc(100%-40px)] max-w-[1120px] items-center gap-[10px] py-5 min-[760px]:grid-cols-[1fr_auto_auto]">
        <p className="m-0 text-base font-bold text-white [&_em]:font-editorial [&_em]:font-medium">
          Diego <em>| Web Designer</em>
        </p>

        <div className="flex flex-wrap gap-4 text-[13px]" aria-label="Links adicionais">
          {instagramUrl ? (
            <a href={instagramUrl} target="_blank" rel="noreferrer">Instagram</a>
          ) : null}
          {linkedinUrl ? (
            <a href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a>
          ) : null}
          {dribbbleUrl ? (
            <a href={dribbbleUrl} target="_blank" rel="noreferrer">Dribbble</a>
          ) : null}
          {location ? <span>{location}</span> : null}
        </div>

        <p className="m-0 text-xs">
          © 2026
        </p>
      </div>
    </footer>
  );
}
