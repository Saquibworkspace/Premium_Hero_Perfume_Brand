import { Outlet } from 'react-router-dom';
import '../styles/appLayout.css';
import Navbar from '../components/navbar/Navbar';
import Footer from '../components/footer/Footer';

function AppLayout() {
  return (
    <div className="app-layout">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default AppLayout;
