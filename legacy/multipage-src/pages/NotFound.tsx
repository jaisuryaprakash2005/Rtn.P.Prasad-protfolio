import { useSeo } from '../hooks/useSeo';
import { Button, Particles, RevealText } from '../components/fx';

export default function NotFound() {
  useSeo({ title: 'Page not found', description: 'The page you are looking for does not exist.', path: '/404' });
  return (
    <section className="relative flex min-h-[90svh] flex-col items-center justify-center overflow-hidden bg-paper px-5 pt-24 text-center">
      <Particles count={30} />
      <p className="gold-text font-display text-[clamp(6rem,18vw,12rem)] font-bold italic leading-none">404</p>
      <RevealText as="h1" animateOnMount text="This address is not on our map." className="mt-4 font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold text-char" />
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button to="/" variant="primary">
          Back home
        </Button>
        <Button to="/projects" variant="ghost">
          Explore projects
        </Button>
      </div>
    </section>
  );
}
