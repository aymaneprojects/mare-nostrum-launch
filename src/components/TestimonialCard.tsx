interface TestimonialCardProps {
  text: string;
  author: string;
  role: string;
  organization?: string;
}

const TestimonialCard = ({ text, author, role, organization }: TestimonialCardProps) => (
  <figure className="mn-bento mn-spot flex h-full flex-col justify-between gap-8 p-7 md:p-9 text-left" data-r>
    <blockquote className="relative text-[17px] md:text-[19px] leading-[1.55] text-foreground">
      <span className="mn-guillemet-suspendu">« </span>{text} »
    </blockquote>
    <figcaption className="flex items-center gap-4">
      <span aria-hidden="true" className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-turquoise/15 text-turquoise font-bold ring-1 ring-turquoise/30">
        {author.charAt(0)}
      </span>
      <span>
        <span className="block font-bold text-foreground">{author}</span>
        <span className="block text-sm text-muted-foreground mt-0.5">
          {role}
          {organization && ` · ${organization}`}
        </span>
      </span>
    </figcaption>
  </figure>
);

export default TestimonialCard;
