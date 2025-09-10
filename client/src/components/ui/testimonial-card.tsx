interface TestimonialCardProps {
  image: string;
  name: string;
  role: string;
  testimonial: string;
}

export default function TestimonialCard({ image, name, role, testimonial }: TestimonialCardProps) {
  return (
    <div className="glassmorphism p-8 rounded-2xl min-w-[350px] flex-shrink-0" data-testid={`testimonial-${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-center mb-4">
        <img 
          src={image} 
          alt={`${name} testimonial`} 
          className="w-12 h-12 rounded-full object-cover mr-4"
          data-testid={`testimonial-image-${name.toLowerCase().replace(/\s+/g, '-')}`}
        />
        <div>
          <h4 className="font-semibold" data-testid={`testimonial-name-${name.toLowerCase().replace(/\s+/g, '-')}`}>
            {name}
          </h4>
          <p className="text-sm text-muted-foreground" data-testid={`testimonial-role-${name.toLowerCase().replace(/\s+/g, '-')}`}>
            {role}
          </p>
        </div>
      </div>
      <p className="text-muted-foreground mb-4" data-testid={`testimonial-text-${name.toLowerCase().replace(/\s+/g, '-')}`}>
        "{testimonial}"
      </p>
      <div className="flex text-accent" data-testid={`testimonial-rating-${name.toLowerCase().replace(/\s+/g, '-')}`}>
        <span>★★★★★</span>
      </div>
    </div>
  );
}
