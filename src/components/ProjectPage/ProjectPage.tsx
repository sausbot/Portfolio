import { useParams, useNavigate } from 'react-router-dom';
import { projects } from '../../data/portfolio';
import styles from './ProjectPage.module.css';

export default function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className={styles.page}>
        <button className={styles.backBtn} onClick={() => navigate('/')}>
          ← Back
        </button>
        <h1 className={styles.title}>Project not found</h1>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <button className={styles.backBtn} onClick={() => navigate('/')}>
        ← Back
      </button>

      <div className={styles.icon}>
        <img src={project.iconSrc} alt={project.title} />
      </div>

      <h1 className={styles.title}>{project.title}</h1>
      <p className={styles.description}>{project.description}</p>

      <div className={styles.tags}>
        {project.techTags.map((tag) => (
          <span key={tag} className={styles.tag}>
            {tag}
          </span>
        ))}
      </div>

      <div className={styles.placeholder}>
        More content coming soon — add photos, videos, or writeups here.
      </div>
    </div>
  );
}
