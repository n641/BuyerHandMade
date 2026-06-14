import { Outlet, ScrollRestoration } from 'react-router-dom';
import { TopNavBar } from '../components/TopNavBar';
import { Footer } from '../components/Footer';
import './AppShell.css';

/** Buyer-app chrome: sticky top nav + routed content + footer. */
export function AppShell() {
  return (
    <div className="app">
      <TopNavBar />
      <main className="app__main">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
}
