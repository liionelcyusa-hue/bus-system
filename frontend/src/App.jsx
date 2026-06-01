import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Passengers from './pages/Passengers';
import Routes from './pages/Routes';
import Bookings from './pages/Bookings';
import Reports from './pages/Reports';

const pages = {
  passengers: Passengers,
  routes: Routes,
  bookings: Bookings,
  reports: Reports
};

function App() {
  const [active, setActive] = useState('passengers');
  const user = { username: 'Dashboard' };

  const ActivePage = pages[active];

  return (
    <main className="min-h-screen lg:grid lg:grid-cols-[18rem_1fr]">
      <div className="lg:min-h-screen">
        <Sidebar active={active} setActive={setActive} user={user} />
      </div>
      <section className="bg-slate-950 p-4 sm:p-6 lg:p-8">
        <ActivePage />
      </section>
    </main>
  );
}

export default App;
