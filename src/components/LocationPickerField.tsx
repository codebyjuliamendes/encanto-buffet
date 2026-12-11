import { useEffect, useRef, useState } from 'react';
import { LocationOption, formatBRL } from '../data/encanto';

interface LocationPickerFieldProps {
  value: string;
  locations: LocationOption[];
  onChange: (locationId: string) => void;
}

export function LocationPickerField({
  value,
  locations,
  onChange,
}: LocationPickerFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const selected = locations.find((loc) => loc.id === value) ?? locations[0];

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

  return (
    <div className="location-picker-wrapper" ref={wrapperRef}>
      <button
        id="location-select"
        type="button"
        className="field-control"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label="Selecionar local do evento"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span>{selected?.name ?? 'São Luís'}</span>
        <span className="field-control__caret" aria-hidden="true">
          ▾
        </span>
      </button>

      {isOpen && (
        <ul
          className="location-popover"
          role="listbox"
          aria-label="Cidades atendidas"
        >
          {locations.map((loc) => {
            const active = loc.id === value;
            return (
              <li key={loc.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  className={`location-option ${active ? 'is-selected' : ''}`}
                  onClick={() => {
                    onChange(loc.id);
                    setIsOpen(false);
                  }}
                >
                  <span>{loc.name}</span>
                  <span className="location-option__fee">
                    {loc.fee === 0 ? 'incluso' : `+ ${formatBRL(loc.fee)}`}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
