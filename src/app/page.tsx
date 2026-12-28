import { Header } from '@/components/Header';
import { Thumbnail } from '@/components/Thumbnail';
import { MyProjects } from '@/components/myProjects';
import { About } from '@/components/aboutMe';
import { Footer } from '@/components/Footer';
import { PointerEffects } from '@/components/PointerEffects';

export default function Page() {
  return (
    <>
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
