import Button from "../ui/Button";

interface HeroProps {
  title: string; 
  subtitle?: string;
  description?: string | React.ReactNode; 
  primaryButton?: {
    text: string;
    onClick: () => void;
  };
  secondaryButton?: {
    text: string;
    onClick: () => void;
  };
  image?: React.ReactNode;
  background?: "gradient" | "solid" | "image";
  className?: string;
  id?: string;
}

export default function Hero({
  title,
  subtitle,
  description,
  primaryButton,
  secondaryButton,
  image,
  background = "gradient",
  id,
}: HeroProps) {
  const backgrounds = {
    gradient: "bg-gradient-to-br from-blue-50 to-green-100",
    solid: "bg-gray-100",
    image: "bg-gray-900",
  };

  return (
    <section className={`${backgrounds[background]} py-10 `} id={id}>
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div
          className={
            image
              ? "grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
              : "max-w-1xl mx-auto text-left"
          }
        >
          <div className="space-y-6">
            {subtitle && (
              <p className="text-blue-600 font-semibold text-sm uppercase tracking-wide">
                {subtitle}
              </p>
            )}

            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              {title}
            </h1>

            {description && (
              <p className="text-xl text-gray-600 leading-relaxed">
                {description}
              </p>
            )}
            {(primaryButton || secondaryButton) && (
              <div className={`flex flex-wrap gap-4 ${!image ? "justify-center" : ""}`}>
                {primaryButton && (
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={primaryButton.onClick}
                  >
                    {primaryButton.text}
                  </Button>
                )}
                {secondaryButton && (
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={secondaryButton.onClick}
                  >
                    {secondaryButton.text}
                  </Button>
                )}
              </div>
            )}
          </div>
          {image && <div className="flex items-center justify-center">{image}</div>}
        </div>
      </div>
    </section>
  );
}