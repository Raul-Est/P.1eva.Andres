import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { addMonths, format, getDay, getDaysInMonth, setDate, startOfMonth } from 'date-fns';
import { es } from 'date-fns/locale';
import { getAllAppointments } from '../services/appointmentService';
import { getAppointmentDay } from '../utils/dateFormatter';

export default function CalendarPage() {
  const [month, setMonth] = useState(() => startOfMonth(new Date()));
  const [appointments, setAppointments] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    const loadAppointments = async () => {
      try {
        const data = await getAllAppointments();
        if (!Array.isArray(data)) {
          if (active) setError('La API devolvió una lista de citas inválida.');
          return;
        }

        const days = data.map((appointment) => getAppointmentDay(appointment?.date));
        if (days.includes(null)) {
          if (active) setError('La API devolvió una fecha de cita inválida.');
          return;
        }
        if (active) setAppointments(days);
      } catch {
        if (active) setError('No se pudieron cargar las citas.');
      }
    };

    loadAppointments();
    return () => { active = false; };
  }, []);

  // JavaScript empieza la semana en domingo; el calendario empieza en lunes.
  const firstDay = (getDay(month) + 6) % 7;
  const daysInMonth = getDaysInMonth(month);
  const weeks = [];
  for (let firstDayOfWeek = 1 - firstDay; firstDayOfWeek <= daysInMonth; firstDayOfWeek += 7) {
    const week = [];
    for (let column = 0; column < 7; column++) {
      const day = firstDayOfWeek + column;
      if (day > 0 && day <= daysInMonth) {
        week.push(day);
      } else {
        week.push(null);
      }
    }
    weeks.push(week);
  }

  const changeMonth = (offset) => {
    setMonth(startOfMonth(addMonths(month, offset)));
  };

  return (
    <div style={{ padding: '40px' }}>
      <h1>Calendario</h1>
      <div>
        <button type="button" onClick={() => changeMonth(-1)}>Mes anterior</button>
        {' '}
        <strong>{format(month, 'MMMM yyyy', { locale: es })}</strong>
        {' '}
        <button type="button" onClick={() => changeMonth(1)}>Mes siguiente</button>
      </div>

      {error && <p role="alert">{error}</p>}
      {!error && appointments === null && <p>Cargando citas...</p>}
      {appointments !== null && (
        <table style={{ width: '100%', marginTop: '20px', borderCollapse: 'collapse' }}>
          <thead>
            <tr>{['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((day) => <th key={day}>{day}</th>)}</tr>
          </thead>
          <tbody>
            {weeks.map((week, index) => (
              <tr key={index}>
                {week.map((day, column) => {
                  if (day === null) return <td key={column} />;
                  const date = format(setDate(month, day), 'yyyy-MM-dd');
                  const count = appointments.filter((appointmentDay) => appointmentDay === date).length;
                  return (
                    <td key={column} style={{ border: '1px solid #ccc', padding: '10px' }}>
                      <Link to={`/dates-by-day?day=${date}`}>{day}</Link>
                      <div>{count} {count === 1 ? 'cita' : 'citas'}</div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
