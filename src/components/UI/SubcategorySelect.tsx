import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import '../../style/UI/custom-select.scss';

interface OptionType {
    value: string;
    label: string;
}

interface SubcategorySelectProps {
    token: string | null;
    handleSubcategorySelectChange: (subcategory: string) => void;
    initialId?: string | null;
    options: OptionType[];
    handleInputChange: (inputValue: React.ChangeEvent<HTMLInputElement>, field: string) => void;
    onBlur: () => void;
    onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
    text: string;
}

const SubcategorySelect: React.FC<SubcategorySelectProps> = ({
    handleSubcategorySelectChange,
    initialId,
    options,
    handleInputChange,
    onBlur,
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
        if (initialId !== undefined && initialId !== null) {
            const found = options.find(o => o.value === initialId);
            setSelectedOption(found ?? null);
        } else {
            setSelectedOption(null);
        }
    }, [initialId, options]);

    // Закрывать при клике вне компонента
    useEffect(() => {
        if (!isOpen) return;
        const handler = (e: MouseEvent) => {
            const target = e.target as Node;
            const insideTrigger = containerRef.current?.contains(target);
            const insideDropdown = dropdownRef.current?.contains(target);
            if (!insideTrigger && !insideDropdown) {
                setIsOpen(false);
                onBlur();
            }
        };
        document.addEventListener('mousedown', handler);
        return () => { document.removeEventListener('mousedown', handler); };
    }, [isOpen, onBlur]);

    const calcDropdownStyle = (): React.CSSProperties => {
        if (!containerRef.current) return {};
        // getBoundingClientRect() всегда viewport-относительный, игнорирует CSS transform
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
            onBlur();
        } else {
            openDropdown();
        }
    };

    const handleSelect = (opt: OptionType) => {
        setSelectedOption(opt);
        handleSubcategorySelectChange(opt.value);
        setSearch('');
        setIsOpen(false);
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearch(value);

        const optionExists = options.some(o => o.label === value);
        if (!optionExists && value) {
            handleInputChange(
                { target: { value } } as React.ChangeEvent<HTMLInputElement>,
                'expense_type'
            );
        }
    };

    const handleClear = (e: React.MouseEvent) => {
        e.stopPropagation();
        setSelectedOption(null);
        setSearch('');
        handleSubcategorySelectChange('');
    };

    const filtered = options.filter(o =>
        o.label.toLowerCase().includes(search.toLowerCase())
    );

    const displayValue = selectedOption ? selectedOption.label : (search !== '' ? search : text);
    const hasClearValue = selectedOption !== null || search !== '';

    const dropdown = isOpen ? (
        <div ref={dropdownRef} className="cselect__dropdown" style={dropdownStyle}>
            <input
                ref={searchRef}
                className="cselect__search"
                value={search}
                onChange={handleSearchChange}
                onClick={e => { e.stopPropagation(); }}
                placeholder="Поиск или новое значение..."
            />
            <ul className="cselect__list">
                {filtered.length === 0 && search !== '' && (
                    <li
                        className="cselect__option cselect__option--create"
                        onMouseDown={e => { e.preventDefault(); }}
                        onClick={e => {
                            e.stopPropagation();
                            handleSubcategorySelectChange(search);
                            setSelectedOption({ value: search, label: search });
                            setIsOpen(false);
                        }}
                    >
                        + Добавить «{search}»
                    </li>
                )}
                {filtered.length === 0 && search === '' && (
                    <li className="cselect__no-options">Опции не найдены</li>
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
                <span className="cselect__value">{displayValue}</span>
                <span className="cselect__actions">
                    {hasClearValue && (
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

export default SubcategorySelect;
