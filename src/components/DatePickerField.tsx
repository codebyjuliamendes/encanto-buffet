import { useEffect, useRef, useState } from 'react';
import statusDotSvg from '../assets/status-dot.svg';
import { formatFieldDate, parseLocalDate, toIsoDate } from '../data/encanto';

interface DatePickerFieldProps {
  value: string;
  blockedDates: Set<string>;
  onChange: (isoDate: string) => void;
  openTrigger: number;
}

const WEEKDAYS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

export function DatePickerField({
  value,
  blockedDates,
  onChange,
  openTrigger,
}: DatePickerFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const initialDate = parseLocalDate(value);
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (openTrigger > 0) {
      const selected = parseLocalDate(value);
      setViewYear(selected.getFullYear());
      setViewMonth(selected.getMonth());
      setIsOpen(true);
    }
  }, [openTrigger, value]);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen]);

  const occupied = blockedDates.has(value);
  const todayIso = toIsoDate(new Date());

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1);
  const startWeekday = firstDayOfMonth.getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const monthTitle = new Intl.DateTimeFormat('pt-BR', {
    month: 'long',
    year: 'numeric',
  }).format(firstDayOfMonth);

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const cells: Array<number | null> = [];
  for (let i = 0; i < startWeekday; i += 1) cells.push(null);
  for (let d = 1; d <= daysInMonth; d += 1) cells.push(d);

  return (
    <div className="date-row" ref={wrapperRef}>
      <div className="date-picker-wrapper">
        <button
          type="button"
          className="field-control"
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          aria-label="Selecionar data do evento"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span>{formatFieldDate(value)}</span>
          <span className="field-control__caret" aria-hidden="true">
            ▾
          </span>
        </button>

        {isOpen && (
          <div className="calendar-popover" role="dialog" aria-label="Calendário de disponibilidade">
            <div className="calendar-popover__head">
              <button
                type="button"
                className="calendar-popover__nav"
                aria-label="Mês anterior"
                onClick={handlePrevMonth}
              >
                ‹
              </button>
              <span className="calendar-popover__month">{monthTitle}</span>
              <button
                type="button"
                className="calendar-popover__nav"
                aria-label="Próximo mês"
                onClick={handleNextMonth}
              >
                ›
              </button>
            </div>

            <div className="calendar-weekdays" aria-hidden="true">
              {WEEKDAYS.map((day, idx) => (
                <span key={`${day}-${idx}`}>{day}</span>
              ))}
            </div>

            <div className="calendar-days">
              {cells.map((day, index) => {
                if (day === null) {
                  return <span key={`empty-${index}`} />;
                }
                const cellDate = new Date(viewYear, viewMonth, day);
                const cellIso = toIsoDate(cellDate);
                const cellOccupied = blockedDates.has(cellIso);
                const isPast = cellIso < todayIso;
                const isSelected = cellIso === value;

                return (
                  <button
                    key={cellIso}
                    type="button"
                    disabled={cellOccupied || isPast}
                    className={[
                      'calendar-day',
                      isSelected ? 'is-selected' : '',
                      cellOccupied ? 'is-occupied' : '',
                      isPast ? 'is-past' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    aria-label={`${day} — ${cellOccupied ? 'ocupada' : 'disponível'}`}
                    onClick={() => {
                      onChange(cellIso);
                      setIsOpen(false);
                    }}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            <div className="calendar-legend">
              <span>Riscado = data ocupada</span>
              <span>Confirmação em 24h</span>
            </div>
          </div>
        )}
      </div>

      <div className={`status-pill ${occupied ? 'is-occupied' : ''}`} data-node-id="18:113">
        {occupied ? (
          <span className="status-pill__dot--occupied" aria-hidden="true" />
        ) : (
          <img src={statusDotSvg} alt="" width={8} height={8} className="status-pill__dot" />
        )}
        <span>
          {occupied
            ? 'Data ocupada · escolha outro dia'
            : 'Disponível · confirmação em até 24h'}
        </span>
      </div>
    </div>
  );
}
