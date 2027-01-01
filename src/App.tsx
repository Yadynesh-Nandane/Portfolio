import Nav from './components/Nav';
import Hero from './components/Hero';
import Section from './components/Section';
import Skills from './components/Skills/Skills';

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Skills />
        <Section id="projects" title="Projects">
          <p>Comming soon</p>
        </Section>
        <Section id="experience" title="Experience">
          <p>Comming soon</p>
        </Section>
        <Section id="contact" title="Contact">
          <p>Comming soon</p>
        </Section>
      </main>
    </>
  );
}

export default App;
