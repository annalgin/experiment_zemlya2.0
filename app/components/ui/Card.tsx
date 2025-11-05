import Button from './Button';
import Badge from './Badge';

interface CardProps {
  title: string;
  description?: string;
  image?: string;
  imageMode?: 'cover' | 'contain';
  background?: string;
  imagePosition?: 'center' | 'top' | 'bottom' | 'left' | 'right' | 'left-top' | 'right-top';
  badge?: string;
  badgeVariant?: "default" | "success" | "warning" | "error" | "info";
  buttonText?: string;
  buttonVariant?: 'primary' | 'secondary';
  onButtonClick?: () => void;
  children?: React.ReactNode;
  className?: string;
}

export default function Card({ 
  title, 
  description, 
  image,
  imageMode = 'cover',
  background = 'bg-white',
  imagePosition = 'center',
  badge,
  badgeVariant = 'info',
  buttonText,
  buttonVariant = 'primary',
  className = '',
  onButtonClick,
  children,
}: CardProps) {

  const styles = {
    card: "bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100",
    imageContainer: "relative w-full h-auto overflow-hidden bg-gray-100",
    image: `w-full h-full ${imageMode === 'cover' ? 'object-cover' : 'object-contain'} object-${imagePosition}`,
    badgeContainer: "absolute top-3 right-3",
    content: "p-6",
    title: "text-xl font-bold text-gray-700 mb-2",
    description: "text-gray-600 mb-4",
  };

  return (
    <div className={`p-4 rounded-lg shadow-md ${background} ${className}`}>
      {image && (
        <div className={styles.imageContainer}>
          <img src={image} alt={title} className={styles.image} />
          {badge && (
            <div className={styles.badgeContainer}>
              <Badge variant={badgeVariant} size="md">
                {badge}
              </Badge>
            </div>
          )}
        </div>
      )}

      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        {description && <p className={styles.description}>{description}</p>}
        {children}
        {buttonText && (
          <Button 
            variant={buttonVariant}
            onClick={onButtonClick}
            size="md"
            fullWidth
          >
            {buttonText}
          </Button>
        )}
      </div>
    </div>
  );
}