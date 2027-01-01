import Nav from './components/Nav';
import Hero from './components/Hero';
import Section from './components/Section';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Skills />
        <Projects />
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
