import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import '../../style/UI/custom-select.scss';

interface OptionType {
    value: number;
    label: string;
}

interface CarSelectProps {
    token: string | null;
    handleCarSelectChange: (carId: number) => void;
    initialCarId?: number | null;
    options: OptionType[];
    text: string | null;
    onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
}

const CarSelect: React.FC<CarSelectProps> = ({
    handleCarSelectChange,
    initialCarId,
    options,
    onClick,
    text,
}) => {
    const [selectedOption, setSelectedOption] = useState<OptionType | null>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');
    const [dropdownStyle, setDropdownStyle] = useState<React.CSSProperties>({});
    const containerRef = useRef<HTMLDivElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const searchRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (initialCarId !== undefined && initialCarId !== null) {
            const found = options.find(o => o.value === initialCarId);
            setSelectedOption(found ?? null);
        } else {
            setSelectedOption(null);
        }
    }, [initialCarId, options]);

    // Закрывать при клике вне компонента (trigger + dropdown оба проверяем)
    useEffect(() => {
        if (!isOpen) return;
        const handler = (e: MouseEvent) => {
            const target = e.target as Node;
            const insideTrigger = containerRef.current?.contains(target);
            const insideDropdown = dropdownRef.current?.contains(target);
            if (!insideTrigger && !insideDropdown) {
                setIsOpen(false);
                setSearch('');
            }
        };
        document.addEventListener('mousedown', handler);
        return () => { document.removeEventListener('mousedown', handler); };
    }, [isOpen]);

    const calcDropdownStyle = (): React.CSSProperties => {
        if (!containerRef.current) return {};
        // getBoundingClientRect() всегда возвращает координаты относительно viewport,
        // игнорируя CSS transform на родителях.
        const rect = containerRef.current.getBoundingClientRect();
        return {
            position: 'fixed',
            top: rect.bottom,
            left: rect.left,
            width: Math.max(rect.width, 160),
            zIndex: 9999,
        };
    };

    const openDropdown = () => {
        setDropdownStyle(calcDropdownStyle());
        setIsOpen(true);
        setTimeout(() => { searchRef.current?.focus(); }, 0);
    };

    // Пересчитывать позицию при скролле / ресайзе пока открыт
    useEffect(() => {
        if (!isOpen) return;
        const update = () => { setDropdownStyle(calcDropdownStyle()); };
        window.addEventListener('scroll', update, true);
        window.addEventListener('resize', update);
        return () => {
            window.removeEventListener('scroll', update, true);
            window.removeEventListener('resize', update);
        };
    }, [isOpen]);

    const handleToggle = (e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
        if (onClick) { onClick(e); }
        if (isOpen) {
            setIsOpen(false);
            setSearch('');
        } else {
            openDropdown();
        }
    };

    const handleSelect = (opt: OptionType) => {
        setSelectedOption(opt);
        handleCarSelectChange(opt.value);
        setIsOpen(false);
        setSearch('');
    };

    const handleClear = (e: React.MouseEvent) => {
        e.stopPropagation();
        setSelectedOption(null);
        handleCarSelectChange(0);
    };

    const filtered = options.filter(o =>
        o.label.toLowerCase().includes(search.toLowerCase())
    );

    const dropdown = isOpen ? (
        <div ref={dropdownRef} className="cselect__dropdown" style={dropdownStyle}>
            <input
                ref={searchRef}
                className="cselect__search"
                value={search}
                onChange={e => { setSearch(e.target.value); }}
                onClick={e => { e.stopPropagation(); }}
                placeholder="Поиск..."
            />
            <ul className="cselect__list">
                {filtered.length === 0 && (
                    <li className="cselect__no-options">Не найдено</li>
                )}
                {filtered.map(opt => (
                    <li
                        key={opt.value}
                        className={`cselect__option${opt.value === selectedOption?.value ? ' cselect__option--selected' : ''}`}
                        onMouseDown={e => { e.preventDefault(); }}
                        onClick={e => { e.stopPropagation(); handleSelect(opt); }}
                    >
                        {opt.label}
                    </li>
                ))}
            </ul>
        </div>
    ) : null;

    return (
        <div
            ref={containerRef}
            className="cselect"
            onClick={handleToggle}
        >
            <div className="cselect__control">
                <span className="cselect__value">
                    {selectedOption ? selectedOption.label : (text ?? 'Выберите...')}
                </span>
                <span className="cselect__actions">
                    {selectedOption && (
                        <span
                            className="cselect__clear"
                            onMouseDown={e => { e.stopPropagation(); }}
                            onClick={handleClear}
                        >×</span>
                    )}
                    <span className="cselect__arrow">{isOpen ? '▴' : '▾'}</span>
                </span>
            </div>

            {createPortal(dropdown, document.body)}
        </div>
    );
};

export default CarSelect;
