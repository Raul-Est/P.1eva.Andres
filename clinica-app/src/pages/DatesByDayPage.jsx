import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getAppointmentsByDay } from '../services/appointmentService';
import { formatDayForApi } from '../utils/appointmentDate';

export default function DatesByDayPage() {
  const [searchParams] = useSearchParams();
  const [day, setDay] = useState(searchParams.get('day') || '');
  const [appointments, setAppointments] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setAppointments(null);

    const formattedDay = formatDayForApi(day);
    if (!formattedDay) {
      setError('Selecciona una fecha válida.');
      return;
    }

    setLoading(true);
    try {
      const data = await getAppointmentsByDay(formattedDay);
      if (!Array.isArray(data)) {
        setError('La API devolvió una lista de citas inválida.');
        return;
      }
      setAppointments(data);
    } catch {
      setError('No se pudieron cargar las citas.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '40px' }}>
      <h1>Citas por Día</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="day">Fecha: </label>
        <input
          id="day"
          type="date"
          value={day}
          disabled={loading}
          onChange={(event) => {
            setDay(event.target.value);
            setAppointments(null);
            setError('');
          }}
          required
        />
        {' '}
        <button type="submit" disabled={loading}>{loading ? 'Buscando...' : 'Buscar'}</button>
      </form>

      {error && <p role="alert">{error}</p>}
      {appointments && (
        appointments.length === 0 ? <p>No hay citas para este día.</p> : (
          <table style={{ width: '100%', marginTop: '20px' }}>
            <thead><tr><th>Centro</th><th>Fecha y hora</th></tr></thead>
            <tbody>
              {appointments.map((appointment, index) => (
                <tr key={index}><td>{appointment.center}</td><td>{appointment.date}</td></tr>
              ))}
            </tbody>
          </table>
        )
      )}
    </div>
  );
}
