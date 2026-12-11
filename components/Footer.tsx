import { Container } from "@/components/Container";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const { footer } = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-white/70 py-6">
      <Container>
        <p className="text-center text-xs font-medium text-muted-foreground sm:text-sm">
          &copy; <span suppressHydrationWarning>{currentYear}</span>{" "}
          {footer.copyrightHolder}. {footer.rightsText}
        </p>
      </Container>
    </footer>
  );
}
