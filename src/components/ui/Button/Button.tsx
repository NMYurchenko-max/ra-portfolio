import React from 'react';
import './Button.css'; // Импорт стилей для кнопки

// Пропсы для компонента Button
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

/**
 * Компонент Button - универсальная кнопка
 * 
 * @component
 * @param props - Свойства компонента
 * @param props.children - Содержимое кнопки
 * @param props.onClick - Обработчик клика
 * @param props.variant - Вариант стиля (primary, secondary, outline)
 * @param props.size - Размер кнопки (small, medium, large)
 * @param props.disabled - Флаг отключенного состояния
 * @param props.type - Тип кнопки (button, submit, reset)
 * @param props.className - Дополнительные CSS классы
 * 
 * @returns Элемент кнопки
 */
const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  type = 'button',
  className = ''
}) => {
  const buttonClass = `btn btn-${variant} btn-${size} ${className}`.trim();

  return (
    <button
      type={type}
      className={buttonClass}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
