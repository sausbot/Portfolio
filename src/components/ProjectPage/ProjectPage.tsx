import { useParams, useNavigate } from 'react-router-dom';
import { projects } from '../../data/portfolio';
import styles from './ProjectPage.module.css';
import ExhaleContent from './ExhaleContent';
import MazeTravellerContent from './MazeTravellerContent';
import GestureLightContent from './GestureLightContent';
import HandleBarContent from './HandleBarContent';
import BleSearchContent from './BleSearchContent';
import TurtleBotContent from './TurtleBotContent';
import MomifyContent from './MomifyContent';

export default function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className={styles.page}>
        <div className={styles.inner}>
          <button className={styles.backBtn} onClick={() => navigate('/')}>
            ← Back
          </button>
          <h1 className={styles.title}>Project not found</h1>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <button className={styles.backBtn} onClick={() => navigate('/')}>
          ← Back
        </button>

        <div className={styles.icon}>
          <img src={project.iconSrc} alt={project.title} />
        </div>

        <h1
          className={styles.title}
          style={['cpap-system', 'maze-traveller', 'gesture-light', 'handlebar', 'momify'].includes(project.id) ? { letterSpacing: '0.18em' } : undefined}
        >
          {project.title}
        </h1>

        {project.id === 'cpap-system' ? (
          <ExhaleContent />
        ) : project.id === 'maze-traveller' ? (
          <MazeTravellerContent />
        ) : project.id === 'gesture-light' ? (
          <GestureLightContent />
        ) : project.id === 'handlebar' ? (
          <HandleBarContent />
        ) : project.id === 'ble-search' ? (
          <BleSearchContent />
        ) : project.id === 'turtlebot' ? (
          <TurtleBotContent />
        ) : project.id === 'momify' ? (
          <MomifyContent />
        ) : (
          <>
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
          </>
        )}
      </div>
    </div>
  );
}
