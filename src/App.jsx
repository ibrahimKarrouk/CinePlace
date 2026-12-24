// This file handles the global layout: navigation bar + pages
import Navbar from './components/Navbar';
import AppRoutes from './routes/AppRoutes';
import Intro from './components/Intro';
import Ambient from './components/Ambient';

export default function App() {
  return (
    <>
      <Intro />
      <Ambient />
      <Navbar />
      <main>
        <AppRoutes />
      </main>
    </>
  );
}
