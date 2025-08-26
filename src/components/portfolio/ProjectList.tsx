import React from 'react';
import type { ProjectListProps } from '../../models/types';
import './ProjectList.css'; // Импорт стилей для ProjectList

/**
 * Компонент ProjectList - отображает список проектов портфолио
 * 
 * @component
 * @param {ProjectListProps} props - Свойства компонента
 * @param {Project[]} props.projects - Массив проектов для отображения
 * 
 * @returns {JSX.Element} Элемент списка проектов
 */
const ProjectList: React.FC<ProjectListProps> = ({ projects }) => {
  return (
    <div className="project-list">
      {projects.map((project, index) => (
        <div key={index} className="project-item">
          <img 
            src={project.img} 
            alt={`Project ${index + 1}`}
            className="project-image"
          />
          <div className="project-category">{project.category}</div>
        </div>
      ))}
    </div>
  );
};

export default ProjectList;
