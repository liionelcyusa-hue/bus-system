import { useState } from 'react';
import { Download, Search } from 'lucide-react';
import api from '../services/api';
import PageHeader from '../components/PageHeader';
import Table from '../components/Table';

function Reports() {
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [report, setReport] = useState({ summary: {}, rows: [] });
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/reports/monthly-passenger-bookings', { params: { month } });
      setReport(data);
    } finally {
      setLoading(false);
    }
  };

  const downloadCsv = () => {
    const header = ['firstname', 'lastname', 'route', 'seatnumber', 'traveldate', 'ticketprice', 'paymentstatus'];
    const lines = [
      header.join(','),
      ...report.rows.map((row) =>
        header.map((key) => `"${String(row[key] ?? '').replaceAll('"', '""')}"`).join(',')
      )
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `kigali-express-report-${month}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <PageHeader title="Reports" description="Generate and download monthly passenger booking revenue reports." />
      <section className="panel mb-6 p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-end">
          <label className="grid gap-1 text-sm font-semibold text-blue-100">
            Report Month
            <input className="field min-w-48" type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
          </label>
          <button className="btn-primary" onClick={generate} disabled={loading}>
            <Search size={18} />
            {loading ? 'Generating...' : 'Generate Report'}
          </button>
          <button className="btn-light" onClick={downloadCsv} disabled={!report.rows.length}>
            <Download size={18} />
            Download CSV
          </button>
        </div>
      </section>

      <section className="mb-6 grid gap-4 md:grid-cols-4">
        {[
          ['Total Bookings', report.summary.totalbookings || 0],
          ['Ticket Revenue', `${report.summary.ticketrevenue || 0} RWF`],
          ['Service Tax', `${report.summary.servicetax || 0} RWF`],
          ['Total Revenue', `${report.summary.totalrevenue || 0} RWF`]
        ].map(([label, value]) => (
          <div key={label} className="panel p-5">
            <p className="text-sm font-semibold text-blue-200/70">{label}</p>
            <p className="mt-2 text-2xl font-bold text-blue-50">{value}</p>
          </div>
        ))}
      </section>

      <section className="panel">
        <Table
          columns={[
            { key: 'firstname', label: 'First Name' },
            { key: 'lastname', label: 'Last Name' },
            { key: 'route', label: 'Route' },
            { key: 'seatnumber', label: 'Seat Number' },
            { key: 'traveldate', label: 'Travel Date', render: (row) => String(row.traveldate).slice(0, 10) },
            { key: 'ticketprice', label: 'Ticket Price' },
            { key: 'paymentstatus', label: 'Payment Status' }
          ]}
          rows={report.rows}
        />
      </section>
    </>
  );
}

export default Reports;
