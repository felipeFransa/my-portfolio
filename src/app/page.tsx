import { Header } from '@/components/Header';
import { Thumbnail } from '@/components/Thumbnail';
import { MyProjects } from '@/components/myProjects';
import { About } from '@/components/aboutMe';
import { Footer } from '@/components/Footer';
import { PointerEffects } from '@/components/PointerEffects';

export default function Page() {
  return (
    <>
      <a
        href="#projetos"
        className="btn fixed left-3 top-3 z-[70] -translate-y-24 bg-orange text-black focus:translate-y-0"
      >
        Pular para os projetos
      </a>
      <Header />
      <main>
        <Thumbnail />
        <MyProjects />
        <About />
      </main>
      <Footer />
      <PointerEffects />
    </>
  );
}
