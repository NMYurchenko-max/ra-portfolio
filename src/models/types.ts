// Интерфейс для проекта портфолио
export interface Project {
  img: string;
  category: string;
}

// Тип для фильтра - строка
export type Filter = string;

// Пропсы для компонента Toolbar
export interface ToolbarProps {
  filters: Filter[];
  selected: Filter;
  onSelectFilter: (filter: Filter) => void;
}

// Пропсы для компонента ProjectList
export interface ProjectListProps {
  projects: Project[];
}
