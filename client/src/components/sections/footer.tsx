import { Facebook, Twitter, Instagram, MessageSquare } from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { name: "Our Fleet", href: "#fleet" },
    { name: "About Us", href: "#about" },
    { name: "Locations", href: "#" },
    { name: "Pricing", href: "#" }
  ];

  const supportLinks = [
    { name: "Contact Us", href: "#contact" },
    { name: "FAQ", href: "#" },
    { name: "Terms of Service", href: "#" },
    { name: "Privacy Policy", href: "#" }
  ];

  const socialIcons = [
    { Icon: Twitter, href: "#", label: "Twitter" },
    { Icon: Facebook, href: "#", label: "Facebook" },
    { Icon: MessageSquare, href: "#", label: "LinkedIn" },
    { Icon: Instagram, href: "#", label: "Instagram" }
  ];

  return (
    <footer id="contact" className="bg-card py-16" data-testid="footer">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div data-testid="footer-brand">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">D</span>
              </div>
              <span className="text-xl font-bold text-foreground">DriveEase</span>
            </div>
            <p className="text-muted-foreground mb-4" data-testid="footer-description">
              Your trusted partner for reliable, affordable, and premium car rentals.
            </p>
            <div className="flex space-x-4">
              {socialIcons.map(({ Icon, href, label }) => (
                <a 
                  key={label}
                  href={href} 
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={label}
                  data-testid={`social-${label.toLowerCase()}`}
                >
                  <Icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div data-testid="footer-quick-links">
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`quick-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div data-testid="footer-support">
            <h3 className="text-lg font-bold mb-4">Support</h3>
            <ul className="space-y-2">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-muted-foreground hover:text-primary transition-colors"
                    data-testid={`support-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div data-testid="footer-contact">
            <h3 className="text-lg font-bold mb-4">Contact Info</h3>
            <div className="space-y-2">
              <p className="text-muted-foreground" data-testid="contact-phone">📞 1-800-DRIVEEASE</p>
              <p className="text-muted-foreground" data-testid="contact-email">✉️ support@driveease.com</p>
              <p className="text-muted-foreground" data-testid="contact-address">📍 123 Rental St, City, State 12345</p>
              <p className="text-muted-foreground" data-testid="contact-hours">🕒 24/7 Customer Support</p>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-muted-foreground" data-testid="copyright">
            © 2024 DriveEase. All rights reserved. Drive with confidence, rent with ease.
          </p>
        </div>
      </div>
    </footer>
  );
}
