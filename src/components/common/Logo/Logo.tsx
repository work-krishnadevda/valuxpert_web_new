import { Link } from "react-router-dom";
import logo from "@/assets/logos/logo.webp";

interface LogoProps {
  height?: number;
  className?: string;
  alt?: string;
  href?: string;
}

export default function Logo({
  height = 48,
  className = "",
  alt = "ValuXpert",
  href = "#hero",
}: LogoProps) {
  const image = (
    <img
      src={logo}
      alt={alt}
      width={161}
      height={40}
      fetchPriority="high"
      decoding="async"
      className={className}
      style={{ height, width: "auto", display: "block" }}
    />
  );

  if (href.startsWith("/")) {
    return (
      <Link to={href} aria-label="ValuXpert — go to homepage">
        {image}
      </Link>
    );
  }

  return (
    <a href={href} aria-label="ValuXpert — go to homepage">
      {image}
    </a>
  );
}
