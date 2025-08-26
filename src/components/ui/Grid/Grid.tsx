import React from 'react';
import type { ReactNode } from 'react';
import './Grid.css'; // Импорт стилей для сетки

// Пропсы для компонента Grid
interface GridProps {
  children: ReactNode;
  columns?: number;
  gap?: number;
}

/**
 * Компонент Grid - контейнер для отображения элементов в сетке
 * 
 * @component
 * @param props - Свойства компонента
 * @param props.children - Дочерние элементы для отображения в сетке
 * @param props.columns - Количество колонок (по умолчанию 3)
 * @param props.gap - Отступ между элементами (по умолчанию 16px)
 * 
 * @returns Элемент сетки
 */
const Grid: React.FC<GridProps> = ({ 
  children, 
  columns = 3, 
  gap = 16 
}) => {
  const gridStyle = {
    '--grid-columns': columns,
    '--grid-gap': `${gap}px`
  } as React.CSSProperties;

  return (
    <div className="grid-container" style={gridStyle}>
      {children}
    </div>
  );
};

export default Grid;
