import styles from './ProjectPage.module.css';

export default function TurtleBotContent() {
  return (
    <div className={styles.richContent}>

      <p className={styles.subtitle}>Programming a TurtleBot to Navigate Unknown Environments</p>
      <p className={styles.metaDate}>Jan 2020 – April 2020</p>

      <p className={styles.sectionBody} style={{ marginTop: '24px' }}>
        As part of the course Mechatronic Systems Design &amp; Integration, challenges had to be completed
        in programming a TurtleBot to localize and map unknown environments. In this challenge the
        TurtleBot had to navigate between boxes in an unknown environment and identify cereal box labels,
        expressing if a duplicate image had been spotted.
      </p>

      <p className={styles.sectionBody} style={{ marginTop: '16px' }}>
        <strong>Role:</strong> I was responsible for implementing the image recognition methods along
        with the testing and development of the path planning algorithm.
      </p>

      <div className={styles.tags} style={{ marginTop: '24px' }}>
        {['C++', 'Odometry', 'Sensors', 'Mapping & Localization', 'Mobile Robotics', 'Gazebo', 'Image Recognition'].map((tag) => (
          <span key={tag} className={styles.tag}>{tag}</span>
        ))}
      </div>

      <hr className={styles.divider} />

      {/* 01. Path Planning */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>01.</span>
          <h2 className={styles.sectionTitle}>Path Planning</h2>
        </div>
        <p className={styles.sectionBody}>
          When navigating between boxes and visiting each location once, there had to be an optimal
          balance between route planning and travelling time — a classic Travelling Salesman Problem.
        </p>
        <p className={styles.sectionBody}>
          A Nearest Neighbour Algorithm was implemented as it plans on-the-go, selecting the closest
          unvisited vertex to its current location until all destinations are visited.
        </p>
        <div className={styles.imagePlaceholder}>[ path planning / navigation videos ]</div>
      </section>

      <hr className={styles.divider} />

      {/* 02. Image Recognition */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>02.</span>
          <h2 className={styles.sectionTitle}>Image Recognition</h2>
        </div>
        <p className={styles.sectionBody}>
          FLANN (Fast Library for Approximate Nearest Neighbours) based feature matching is an OpenCV
          library containing a collection of algorithms optimized for image identification with high
          dimensional features.
        </p>
        <p className={styles.sectionBody}>
          Homography operates by removing perspective and estimates corner coordinates through a
          normalization matrix. Vectors are drawn between the object tag and scene tag if enough matching
          points can be found — these vectors appear straight and parallel when a correct match is made.
          A minimum of 4 matching points are required to run Homography.
        </p>
        <div className={styles.imagePlaceholder}>[ image recognition results ]</div>
      </section>

    </div>
  );
}
