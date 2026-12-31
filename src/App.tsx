import Nav from './components/Nav';
import Hero from './components/Hero';
import Section from './components/Section';

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Section id="skills" title="Skills">
          <p>Comming soon</p>
        </Section>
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
