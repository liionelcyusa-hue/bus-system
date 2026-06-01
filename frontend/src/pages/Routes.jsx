import { useEffect, useState } from 'react';
import { Edit, Save, Trash2 } from 'lucide-react';
import api from '../services/api';
import PageHeader from '../components/PageHeader';
import Table from '../components/Table';

const emptyForm = { routecode: '', origin: '', destination: '', distancekm: '', ticketprice: '', servicetax: '' };

function Routes() {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  const load = async () => {
    const { data } = await api.get('/routes');
    setRows(data);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      if (editing) {
        await api.put(`/routes/${editing}`, form);
      } else {
        await api.post('/routes', form);
      }
      setForm(emptyForm);
      setEditing(null);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save route');
    }
  };

  const edit = (row) => {
    setEditing(row.routecode);
    setForm({ ...row });
  };

  const remove = async (code) => {
    await api.delete(`/routes/${code}`);
    load();
  };

  return (
    <>
      <PageHeader title="Routes" description="Manage intercity routes, distances, ticket prices, and service tax." />
      <section className="panel mb-6 p-5">
        <form onSubmit={submit} className="grid gap-4 lg:grid-cols-6">
          <input className="field" placeholder="routecode" value={form.routecode} onChange={(e) => setForm({ ...form, routecode: e.target.value })} required disabled={Boolean(editing)} />
          <input className="field" placeholder="origin" value={form.origin} onChange={(e) => setForm({ ...form, origin: e.target.value })} required />
          <input className="field" placeholder="destination" value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })} required />
          <input className="field" type="number" min="1" step="0.01" placeholder="distance km" value={form.distancekm} onChange={(e) => setForm({ ...form, distancekm: e.target.value })} required />
          <input className="field" type="number" min="0" step="0.01" placeholder="ticket price" value={form.ticketprice} onChange={(e) => setForm({ ...form, ticketprice: e.target.value })} required />
          <div className="flex gap-3">
            <input className="field" type="number" min="0" step="0.01" placeholder="service tax" value={form.servicetax} onChange={(e) => setForm({ ...form, servicetax: e.target.value })} />
            <button className="btn-primary shrink-0">
              <Save size={18} />
              {editing ? 'Update' : 'Add'}
            </button>
          </div>
        </form>
        {error && <p className="mt-3 text-sm text-rose-700">{error}</p>}
      </section>
      <section className="panel">
        <Table
          columns={[
            { key: 'routecode', label: 'Code' },
            { key: 'origin', label: 'Origin' },
            { key: 'destination', label: 'Destination' },
            { key: 'distancekm', label: 'Distance Km' },
            { key: 'ticketprice', label: 'Ticket Price' },
            { key: 'servicetax', label: 'Service Tax' }
          ]}
          rows={rows}
          actions={(row) => (
            <div className="flex justify-end gap-2">
              <button className="btn-light px-3" onClick={() => edit(row)} title="Edit route">
                <Edit size={16} />
              </button>
              <button className="btn-danger px-3" onClick={() => remove(row.routecode)} title="Delete route">
                <Trash2 size={16} />
              </button>
            </div>
          )}
        />
      </section>
    </>
  );
}

export default Routes;
