import { Link, Route, Routes } from 'react-router-dom';
import './App.css';
import { lazy, Suspense } from 'react';

const Home = lazy(() => import('./Pages/Home'));
const About = lazy(() => import('./Pages/About'));

function App() {
  return (
    <>
      <main>Welcom in my App</main>
      <Suspense fallback={<p>Loading...</p>}>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Suspense>
      <Link to="/about">Go To About</Link>
      <br />
      <Link to="/home">Go To Home</Link>
    </>
  );
}

export default App;
