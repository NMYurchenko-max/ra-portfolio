import React from 'react';
import type { ToolbarProps } from '../../models/types';
import './Toolbar.css'; // Импорт стилей для Toolbar

/**
 * Компонент Toolbar - отображает фильтры портфолио
 * 
 * @component
 * @param props - Свойства компонента
 * @returns Элемент панели инструментов с фильтрами
 */
const Toolbar: React.FC<ToolbarProps> = ({ filters, selected, onSelectFilter }) => {
  return (
    <div className="toolbar">
      {filters.map((filter) => (
        <button
          key={filter}
          className={`toolbar-btn ${filter === selected ? 'active' : ''}`}
          onClick={() => onSelectFilter(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default Toolbar;
