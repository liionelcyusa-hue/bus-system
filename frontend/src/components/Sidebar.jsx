import { Bus, CalendarCheck, FileText, Map, Users } from 'lucide-react';

const items = [
  { id: 'passengers', label: 'Passengers', icon: Users },
  { id: 'routes', label: 'Routes', icon: Map },
  { id: 'bookings', label: 'Bookings', icon: CalendarCheck },
  { id: 'reports', label: 'Reports', icon: FileText }
];

function Sidebar({ active, setActive, user }) {
  return (
    <aside className="flex h-full w-full flex-col bg-black p-4 text-white lg:w-72">
      <div className="flex items-center gap-3 border-b border-blue-500/20 pb-5">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-600">
          <Bus size={24} />
        </span>
        <div>
          <h1 className="text-lg font-bold leading-tight">Kigali Express</h1>
          <p className="text-xs text-blue-200/70">Bus Company</p>
        </div>
      </div>

      <nav className="mt-6 grid gap-2">
        {items.map((item) => {
          const Icon = item.icon;
          const selected = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`flex items-center gap-3 rounded-md px-3 py-3 text-left text-sm font-semibold transition ${
                selected ? 'bg-blue-600 text-white' : 'text-blue-100/70 hover:bg-blue-950 hover:text-white'
              }`}
              title={item.label}
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-blue-500/20 pt-4">
        <p className="mb-3 truncate text-sm text-blue-200/70">{user?.username}</p>
      </div>
    </aside>
  );
}

export default Sidebar;
