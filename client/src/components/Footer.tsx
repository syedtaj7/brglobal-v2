import { Link } from "wouter";

export default function Footer() {
  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/pricing", label: "Pricing" },
    { href: "/testimonials", label: "Testimonials" },
    { href: "/contact", label: "Contact Us" }
  ];

  return (
    <footer className="bg-primary text-primary-foreground py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-2">BRGlobal</h3>
            <p className="text-sm opacity-80">
              Your trusted partner in Google Ads management and digital marketing excellence.
            </p>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-end gap-4">
            {links.map(({ href, label }) => (
              <Link key={href} href={href}>
                <a className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  {label}
                </a>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-primary-foreground/20 text-center text-sm opacity-80">
          <p>&copy; {new Date().getFullYear()} BRGlobal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}