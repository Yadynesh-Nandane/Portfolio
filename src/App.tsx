import { profile } from './data/content';

function App() {
  return (
    <main className="wrap">
      <h1>{profile.name}</h1>
      <p>{profile.role}</p>
    </main>
  );
}

export default App;
