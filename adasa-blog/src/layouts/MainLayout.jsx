import { Outlet, ScrollRestoration } from 'react-router';
import { Navbar } from '../component/Navbar/Navbar';
import { Footer } from '../component/Footer/Footer';


export default function MainLayout() {
  return (
    <>
       <div className="min-h-screen flex flex-col bg-[#0a0a0a] text-white">
      <ScrollRestoration />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
    </>
  );
}
