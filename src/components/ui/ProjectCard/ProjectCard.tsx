import React from 'react';
import type { Project } from '../../../models/types';
import './ProjectCard.css'; // Импорт стилей для карточки проекта

// Пропсы для компонента ProjectCard
interface ProjectCardProps {
  project: Project;
}

/**
 * Компонент ProjectCard - отображает карточку проекта
 * 
 * @component
 * @param props - Свойства компонента
 * @param props.project - Данные проекта для отображения
 * 
 * @returns Элемент карточки проекта
 */
const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="project-card">
      <img 
        src={project.img} 
        alt={`Project ${project.category}`}
        className="project-image"
      />
      <div className="project-category">{project.category}</div>
    </div>
  );
};

export default ProjectCard;
