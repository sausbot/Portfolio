import { useNavigate } from 'react-router-dom';
import type { Project } from '../../types';
import DraggableIcon from '../DraggableIcon/DraggableIcon';
import styles from './ProjectsView.module.css';

interface Props {
  projects: Project[];
}

export default function ProjectsView({ projects }: Props) {
  const navigate = useNavigate();

  return (
    <div className={styles.canvas}>
      {projects.map((project) => (
        <DraggableIcon
          key={project.id}
          iconSrc={project.iconSrc}
          label={project.title}
          defaultPosition={project.defaultPosition}
          onActivate={() => navigate(`/projects/${project.id}`)}
        />
      ))}
    </div>
  );
}
