import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getAppointmentsByDay } from '../services/appointmentService';
import { formatApiDateTime, formatDayForApi } from '../utils/dateFormatter';

export default function DatesByDayPage() {
  const [searchParams] = useSearchParams();
  const initialDay = searchParams.get('day') || '';
  const [day, setDay] = useState(initialDay);
  const [search, setSearch] = useState(initialDay 
    ? { day: initialDay } 
    : null);
  const [appointments, setAppointments] = useState(null);
  const [loading, setLoading] = useState(Boolean(initialDay));
  const [error, setError] = useState('');

  useEffect(() => {
    if (!search) return;

    let active = true;
    const loadAppointments = async () => {
      const formattedDay = formatDayForApi(search.day);
      if (!formattedDay) {
        if (active) {
          setError('Selecciona una fecha válida.');
          setLoading(false);
        }
        return;
      }

      try {
        const data = await getAppointmentsByDay(formattedDay);
        if (!active) return;
        if (!Array.isArray(data)) {
          setError('La API devolvió una lista de citas inválida.');
          return;
        }
        setAppointments(data);
      } catch {
        if (active) setError('No se pudieron cargar las citas.');
      } finally {
        if (active) setLoading(false);
      }
    };

    loadAppointments();
    return () => { active = false; };
  }, [search]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    setAppointments(null);
    setLoading(true);
    // Un objeto nuevo permite volver a buscar la misma fecha.
    setSearch({ day });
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
                <tr key={index}><td>{appointment.center}</td><td>{formatApiDateTime(appointment.date)}</td></tr>
              ))}
            </tbody>
          </table>
        )
      )}
    </div>
  );
}
