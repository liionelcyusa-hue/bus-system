import { useEffect, useState } from 'react';
import { Edit, Save, Trash2 } from 'lucide-react';
import api from '../services/api';
import PageHeader from '../components/PageHeader';
import Table from '../components/Table';

const emptyForm = {
  seatnumber: '',
  traveldate: '',
  paymentstatus: 'Pending',
  passengerid: '',
  routecode: ''
};

function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [passengers, setPassengers] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  const load = async () => {
    const [bookingRes, passengerRes, routeRes] = await Promise.all([
      api.get('/bookings'),
      api.get('/passengers'),
      api.get('/routes')
    ]);
    setBookings(bookingRes.data);
    setPassengers(passengerRes.data);
    setRoutes(routeRes.data);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      if (editing) {
        await api.put(`/bookings/${editing}`, form);
      } else {
        await api.post('/bookings', form);
      }
      setForm(emptyForm);
      setEditing(null);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save booking');
    }
  };

  const edit = (row) => {
    setEditing(row.bookingid);
    setForm({
      seatnumber: row.seatnumber,
      traveldate: String(row.traveldate).slice(0, 10),
      paymentstatus: row.paymentstatus,
      passengerid: row.passengerid,
      routecode: row.routecode
    });
  };

  const remove = async (id) => {
    await api.delete(`/bookings/${id}`);
    load();
  };

  return (
    <>
      <PageHeader title="Bookings" description="Sell tickets while preventing duplicate seats on the same trip." />
      <section className="panel mb-6 p-5">
        <form onSubmit={submit} className="grid gap-4 lg:grid-cols-6">
          <input className="field" placeholder="seat number" value={form.seatnumber} onChange={(e) => setForm({ ...form, seatnumber: e.target.value })} required />
          <input className="field" type="date" value={form.traveldate} onChange={(e) => setForm({ ...form, traveldate: e.target.value })} required />
          <select className="field" value={form.paymentstatus} onChange={(e) => setForm({ ...form, paymentstatus: e.target.value })}>
            <option>Pending</option>
            <option>Paid</option>
            <option>Cancelled</option>
          </select>
          <select className="field" value={form.passengerid} onChange={(e) => setForm({ ...form, passengerid: e.target.value })} required>
            <option value="">Passenger</option>
            {passengers.map((passenger) => (
              <option key={passenger.passengerid} value={passenger.passengerid}>
                {passenger.firstname} {passenger.lastname}
              </option>
            ))}
          </select>
          <select className="field" value={form.routecode} onChange={(e) => setForm({ ...form, routecode: e.target.value })} required>
            <option value="">Route</option>
            {routes.map((route) => (
              <option key={route.routecode} value={route.routecode}>
                {route.origin} - {route.destination}
              </option>
            ))}
          </select>
          <button className="btn-primary">
            <Save size={18} />
            {editing ? 'Update' : 'Add'}
          </button>
        </form>
        {error && <p className="mt-3 text-sm text-rose-700">{error}</p>}
      </section>
      <section className="panel">
        <Table
          columns={[
            { key: 'bookingid', label: 'ID' },
            { key: 'firstname', label: 'First Name' },
            { key: 'lastname', label: 'Last Name' },
            { key: 'route', label: 'Route', render: (row) => `${row.origin} - ${row.destination}` },
            { key: 'seatnumber', label: 'Seat' },
            { key: 'traveldate', label: 'Travel Date', render: (row) => String(row.traveldate).slice(0, 10) },
            { key: 'ticketprice', label: 'Ticket Price' },
            { key: 'paymentstatus', label: 'Payment' }
          ]}
          rows={bookings}
          actions={(row) => (
            <div className="flex justify-end gap-2">
              <button className="btn-light px-3" onClick={() => edit(row)} title="Edit booking">
                <Edit size={16} />
              </button>
              <button className="btn-danger px-3" onClick={() => remove(row.bookingid)} title="Delete booking">
                <Trash2 size={16} />
              </button>
            </div>
          )}
        />
      </section>
    </>
  );
}

export default Bookings;
