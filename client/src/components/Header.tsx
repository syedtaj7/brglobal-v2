import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { FaInstagram, FaTwitter, FaFacebook, FaEnvelope, FaLinkedin } from "react-icons/fa";

export default function Header() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" }, // Changed from /Services to /services
    { href: "/contact", label: "Contact Us" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <motion.h1
            className="text-2xl font-bold text-primary cursor-pointer"
            whileHover={{ scale: 1.05 }}
          >
            BRGlobal
          </motion.h1>
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          {links.map(({ href, label }) => (
            <Link key={href} href={href}>
              <motion.a
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location === href ? "text-primary" : "text-muted-foreground"
                }`}
                whileHover={{ y: -2 }}
              >
                {label}
              </motion.a>
            </Link>
          ))}
        </nav>

        <div className="flex items-center space-x-4">
          {[
            {
              Icon: FaInstagram,
              url: "https://www.instagram.com/thebrglobal/",
            },
            { Icon: FaTwitter, url: "https://x.com/brmarketing837" },
            { Icon: FaEnvelope, url: "mailto:brmarketing837@gmail.com" },
            { Icon: FaLinkedin, url: "https://www.linkedin.com/in/br-global-12a492356/"}
          ].map(({ Icon, url }, i) => (
            <motion.a
              key={i}
              href={url}
              className="text-muted-foreground hover:text-primary"
              whileHover={{ scale: 1.2 }}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon className="h-5 w-5" />
            </motion.a>
          ))}
        </div>
      </div>
    </header>
  );
}
