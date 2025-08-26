import React from 'react';
import type { Project, Filter } from '../../models/types';
import { projectsData, getAllFilters } from '../../dataSources/localData';
import Toolbar from './Toolbar';
import ProjectList from './ProjectList';

/**
 * Интерфейс состояния компонента Portfolio
 */
interface PortfolioState {
  selectedFilter: Filter;
  projects: Project[];
}

/**
 * Компонент Portfolio - главный компонент портфолио с фильтрами
 * Классовый компонент с состоянием для управления фильтрацией проектов
 * 
 * @component
 * @class
 * @extends React.Component<object, PortfolioState>
 */
class Portfolio extends React.Component<object, PortfolioState> {
  /**
   * Конструктор компонента Portfolio
   * Инициализирует состояние компонента
   * 
   * @param props - Свойства компонента (пустой объект)
   */
  constructor(props: object) {
    super(props);
    
    // Инициализация состояния
    this.state = {
      selectedFilter: 'All', // Начальный фильтр - "All"
      projects: projectsData // Все проекты из данных
    };
  }

  /**
   * Обработчик выбора фильтра
   * Обновляет состояние с выбранным фильтром
   * 
   * @param filter - Выбранный фильтр
   */
  handleSelectFilter = (filter: Filter): void => {
    this.setState({ selectedFilter: filter });
  };

  /**
   * Метод для фильтрации проектов по выбранной категории
   * Если выбран фильтр "All", возвращает все проекты
   * Иначе возвращает проекты только выбранной категории
   * 
   * @returns Отфильтрованный массив проектов
   */
  getFilteredProjects = (): Project[] => {
    const { selectedFilter, projects } = this.state;
    
    if (selectedFilter === 'All') {
      return projects; // Возвращаем все проекты
    }
    
    // Фильтруем проекты по выбранной категории
    return projects.filter(project => project.category === selectedFilter);
  };

  /**
   * Метод рендеринга компонента
   * 
   * @returns JSX разметка компонента
   */
  render() {
    const { selectedFilter } = this.state;
    const filteredProjects = this.getFilteredProjects();
    const filters = getAllFilters();

    console.log('Selected Filter:', selectedFilter); // Лог для проверки выбранного фильтра
    console.log('Filtered Projects:', filteredProjects); // Лог для проверки отфильтрованных проектов

    return (
      <div className="portfolio">
        {/* Панель инструментов с фильтрами */}
        <Toolbar
          filters={filters}
          selected={selectedFilter}
          onSelectFilter={this.handleSelectFilter}
        />
        
        {/* Список отфильтрованных проектов */}
        <ProjectList projects={filteredProjects} />
      </div>
    );
  }
}

export default Portfolio;
