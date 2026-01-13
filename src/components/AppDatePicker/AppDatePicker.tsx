import React, { useState, useCallback, useMemo, type ReactNode } from 'react';
import { AppBaseDropdown, type AppBaseDropdownProps } from '../AppBaseDropdown';
import { AppBaseInput, type AppBaseInputProps } from '../AppBaseInput';
import { AppButton } from '../AppButton';
import { AppIcon } from '../AppIcon';
import './AppDatePicker.css';

export interface AppDatePickerProps {
  value?: Date;
  label?: string;
  disabled?: boolean;
  error?: string;
  focused?: boolean;
  required?: boolean;
  placeholder?: string;
  clearable?: boolean;
  minDate?: Date;
  maxDate?: Date;
  dateFormat?: string;
  onChange?(value: Date | undefined): void;
  toggle?: ReactNode;
  dropdown?: ReactNode;
  toggleProps?: Partial<AppBaseInputProps>;
  baseDropdownProps?: Partial<AppBaseDropdownProps>;
}

export const AppDatePicker: React.FC<AppDatePickerProps> = ({
  value,
  label,
  disabled = false,
  error,
  focused = false,
  required = false,
  placeholder = 'Выберите дату',
  clearable = false,
  minDate,
  maxDate,
  dateFormat = 'DD.MM.YYYY',
  onChange,
  toggle,
  dropdown,
  toggleProps = {},
  baseDropdownProps = {},
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [internalFocused, setInternalFocused] = useState(focused);
  const [currentMonth, setCurrentMonth] = useState(value || new Date());

  // Форматирование даты для отображения
  const formatDate = useCallback((date: Date): string => {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    
    return dateFormat
      .replace('DD', day)
      .replace('MM', month)
      .replace('YYYY', year.toString());
  }, [dateFormat]);

  // Получение отображаемого значения
  const displayValue = useMemo(() => {
    return value ? formatDate(value) : '';
  }, [value, formatDate]);

  // Генерация дней месяца
  const generateCalendar = useCallback(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const firstDayOfWeek = firstDay.getDay();
    const daysInMonth = lastDay.getDate();
    
    const days: (Date | null)[] = [];
    
    // Добавляем пустые ячейки для дней предыдущего месяца
    for (let i = 0; i < (firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1); i++) {
      days.push(null);
    }
    
    // Добавляем дни текущего месяца
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  }, [currentMonth]);

  // Проверка, доступна ли дата для выбора
  const isDateDisabled = useCallback((date: Date): boolean => {
    if (minDate && date < minDate) return true;
    return !!maxDate && date > maxDate;
  }, [minDate, maxDate]);

  // Проверка, выбрана ли дата
  const isDateSelected = useCallback((date: Date): boolean => {
    if (!value) return false;
    return date.toDateString() === value.toDateString();
  }, [value]);

  // Обработчик выбора даты
  const handleDateSelect = useCallback((date: Date) => {
    if (isDateDisabled(date)) return;
    
    if (onChange) {
      onChange(date);
    }
    setIsOpen(false);
  }, [onChange, isDateDisabled]);

  // Обработчик очистки значения
  const handleClear = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    if (onChange) {
      onChange(undefined);
    }
  }, [onChange]);

  // Навигация по месяцам
  const goToPreviousMonth = useCallback(() => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  }, []);

  const goToNextMonth = useCallback(() => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  }, []);

  // Обработчики фокуса
  const handleFocus = useCallback(() => {
    setIsOpen(true);
    setInternalFocused(true);
  }, []);

  const handleBlur = useCallback(() => {
    setInternalFocused(false);
  }, []);

  // Обработчик закрытия дропдауна
  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const calendar = generateCalendar();
  const monthNames = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
  ];
  const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

  // Компонент календаря
  const calendarDropdown = (
    <div className="app-date-picker__calendar">
      <div className="app-date-picker__header">
        <AppButton
          variant="text"
          size="small"
          onClick={goToPreviousMonth}
        >
          <AppIcon icon="chevron-left" />
        </AppButton>
        <span className="app-date-picker__month-year">
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </span>
        <AppButton
          variant="text"
          size="small"
          onClick={goToNextMonth}
        >
          <AppIcon icon="chevron-right" />
        </AppButton>
      </div>
      
      <div className="app-date-picker__weekdays">
        {weekDays.map(day => (
          <div key={day} className="app-date-picker__weekday">
            {day}
          </div>
        ))}
      </div>
      
      <div className="app-date-picker__days">
        {calendar.map((date, index) => (
          <div
            key={index}
            className={`app-date-picker__day ${
              !date ? 'app-date-picker__day--empty' : ''
            } ${
              date && isDateSelected(date) ? 'app-date-picker__day--selected' : ''
            } ${
              date && isDateDisabled(date) ? 'app-date-picker__day--disabled' : ''
            }`}
            onClick={() => date && handleDateSelect(date)}
          >
            {date?.getDate()}
          </div>
        ))}
      </div>
    </div>
  );

  // Компонент тоггла
  const inputToggle = (
    <AppBaseInput
      {...toggleProps}
      value={displayValue}
      placeholder={placeholder}
      label={label}
      disabled={disabled}
      error={error}
      required={required}
      focused={internalFocused}
      filled={!!value}
      readOnly
      onFocus={handleFocus}
      onBlur={handleBlur}
      rightIcon={
        <div className="app-date-picker__icons">
          {clearable && value && (
            <div
              onClick={handleClear}
              className="app-date-picker__clear"
            >
              <AppIcon icon="close" />
            </div>
          )}
          <AppIcon icon="calendar" />
        </div>
      }
    />
  );

  return (
    <div className="app-date-picker">
      <AppBaseDropdown
        {...baseDropdownProps}
        opened={isOpen}
        onClose={handleClose}
        toggle={toggle || inputToggle}
        dropdown={dropdown || calendarDropdown}
      />
    </div>
  );
};