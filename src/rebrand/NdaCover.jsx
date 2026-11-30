import React from 'react';
import './nda-cover.css';

const copy = {
  ru: {
    schedule: 'График смен', team: 'Команда', days: ['Пн', 'Вт', 'Ср'],
    shifts: { day: 'День', evening: 'Вечер', off: 'Выходной' },
    question: 'Как получить доступ к сервису?',
    answer: 'Создайте заявку в каталоге услуг и укажите, к какому сервису нужен доступ.',
    source: 'Источник · Инструкция по доступам, § 2',
    note: 'Пример сценария · NDA',
  },
  en: {
    schedule: 'Shift schedule', team: 'Team', days: ['Mon', 'Tue', 'Wed'],
    shifts: { day: 'Day', evening: 'Evening', off: 'Off' },
    question: 'How do I request access to a service?',
    answer: 'Submit a request in the service catalog and specify which service you need.',
    source: 'Source · Access guide, § 2',
    note: 'Illustrative example · NDA',
  },
};

const shifts = [
  ['day', 'day', 'off'],
  ['evening', 'off', 'evening'],
];

export default function NdaCover({ id, lang }) {
  const t = copy[lang];
  return (
    <figure className="rb-nda-cover">
      {id === 'enterprise' ? (
        <table className="rb-nda-schedule">
          <caption>{t.schedule}</caption>
          <thead>
            <tr><th scope="col">{t.team}</th>{t.days.map(day => <th scope="col" key={day}>{day}</th>)}</tr>
          </thead>
          <tbody>
            {shifts.map((row, index) => (
              <tr key={index}>
                <th scope="row">{index === 0 ? 'A' : 'B'}</th>
                {row.map((shift, day) => <td key={day}><span className={`shift-${shift}`}>{t.shifts[shift]}</span></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="rb-nda-answer">
          <strong>{t.question}</strong>
          <p>{t.answer}</p>
          <span>{t.source}</span>
        </div>
      )}
      <figcaption>{t.note}</figcaption>
    </figure>
  );
}
