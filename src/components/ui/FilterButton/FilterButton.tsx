import React from 'react';
import './FilterButton.css'; // Импорт стилей для кнопки фильтра

// Пропсы для компонента FilterButton
interface FilterButtonProps {
  filter: string;
  isSelected: boolean;
  onClick: () => void;
}

/**
 * Компонент FilterButton - отдельная кнопка фильтра
 * 
 * @component
 * @param props - Свойства компонента
 * @param props.filter - Название фильтра
 * @param props.isSelected - Флаг активного состояния
 * @param props.onClick - Обработчик клика
 * 
 * @returns Элемент кнопки фильтра
 */
const FilterButton: React.FC<FilterButtonProps> = ({ filter, isSelected, onClick }) => {
  return (
    <button
      className={`filter-btn ${isSelected ? 'active' : ''}`}
      onClick={onClick}
    >
      {filter}
    </button>
  );
};

export default FilterButton;
