import Link from "next/link";

interface FooterLink {
  label: string;
  href: string;
}

interface FooterProps {
  sections?: FooterLink[];
  socialLinks?: React.ReactNode;
  copyright?: string;
  description?: React.ReactNode;
  contactText?: React.ReactNode;
}

export default function Footer({
  description,
  sections = [],
  socialLinks,
  copyright,
  contactText,
}: FooterProps) {
  return (
    <footer className="bg-gradient-to-br from-blue-200 to-green-300 text-gray-700">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-wrap justify-between gap-8 mb-8 items-start">
          <div className="flex-shrink-0">
            {sections.length > 0 && (
              <ul className="space-y-2">
                {sections.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={link.href}
                      className="font-bold text-gray-700 hover:text-black transition-colors text-md"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex-shrink-0 flex gap-8 items-center">
            {contactText && (
              <p className="font-bold text-md text-gray-700">
                {contactText}
              </p>
            )}
            {description && (
              <div>
                {description}
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-700">
            {copyright || `© ${new Date().getFullYear()} Все права защищены.`}
          </p>

          {socialLinks && (
            <div className="flex items-center gap-4">{socialLinks}</div>
          )}
        </div>
      </div>
    </footer>
  );
}