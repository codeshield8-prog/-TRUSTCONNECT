import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-brand-dark py-32 sm:py-40">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand-purple/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-brand-orange/25 blur-3xl" />
      <Container className="relative text-center">
        <p className="text-7xl font-extrabold text-gradient sm:text-8xl">404</p>
        <h1 className="mt-6 text-3xl font-bold text-white sm:text-4xl">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base text-slate-300">
          The page you are looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="/" size="lg">
            Back to Home
          </Button>
          <Button href="/contact" variant="white" size="lg">
            Contact Us
          </Button>
        </div>
      </Container>
    </section>
  );
}
