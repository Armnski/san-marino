import { site } from '@/config/site';
import { Mandala } from '@/components/motion/Mandala';
import { Reveal } from '@/components/motion/Reveal';

export default function Page() {
  return (
    <>
      <h1>{site.name}</h1>
      <Mandala variant="divider" className="text-on-bg-accent mx-auto my-8 w-60" />
      <Reveal as="p" className="mx-auto max-w-prose px-4">Willkommen im San Marino.</Reveal>
    </>
  );
}
