import { Outlet } from 'react-router-dom';
import Navbar from './public/Navbar';
import Footer from './public/Footer';

export default function PublicLayout() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-main)', color: 'var(--text-main)' }}>
      <Navbar />
      <main><Outlet /></main>
      <Footer />
    </div>
  );
}
