import { useEffect, useState } from 'react';
import { Edit, Save, Trash2 } from 'lucide-react';
import api from '../services/api';
import PageHeader from '../components/PageHeader';
import Table from '../components/Table';

const emptyForm = { firstname: '', lastname: '', telephone: '', nationalid: '', gender: 'Male' };

function Passengers() {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  const load = async () => {
    const { data } = await api.get('/passengers');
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
        await api.put(`/passengers/${editing}`, form);
      } else {
        await api.post('/passengers', form);
      }
      setForm(emptyForm);
      setEditing(null);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save passenger');
    }
  };

  const edit = (row) => {
    setEditing(row.passengerid);
    setForm({
      firstname: row.firstname,
      lastname: row.lastname,
      telephone: row.telephone,
      nationalid: row.nationalid,
      gender: row.gender
    });
  };

  const remove = async (id) => {
    await api.delete(`/passengers/${id}`);
    load();
  };

  return (
    <>
      <PageHeader title="Passengers" description="Record passenger details digitally for faster bookings." />
      <section className="panel mb-6 p-5">
        <form onSubmit={submit} className="grid gap-4 lg:grid-cols-6">
          {['firstname', 'lastname', 'telephone', 'nationalid'].map((name) => (
            <input
              key={name}
              className="field"
              placeholder={name}
              value={form[name]}
              onChange={(event) => setForm({ ...form, [name]: event.target.value })}
              required
            />
          ))}
          <select className="field" value={form.gender} onChange={(event) => setForm({ ...form, gender: event.target.value })}>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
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
            { key: 'passengerid', label: 'No.' },
            { key: 'firstname', label: 'First Name' },
            { key: 'lastname', label: 'Last Name' },
            { key: 'telephone', label: 'Telephone' },
            { key: 'nationalid', label: 'National ID' },
            { key: 'gender', label: 'Gender' }
          ]}
          rows={rows}
          actions={(row) => (
            <div className="flex justify-end gap-2">
              <button className="btn-light px-3" onClick={() => edit(row)} title="Edit passenger">
                <Edit size={16} />
              </button>
              <button className="btn-danger px-3" onClick={() => remove(row.passengerid)} title="Delete passenger">
                <Trash2 size={16} />
              </button>
            </div>
          )}
        />
      </section>
    </>
  );
}

export default Passengers;
