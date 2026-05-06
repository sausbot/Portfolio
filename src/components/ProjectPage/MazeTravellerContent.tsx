import styles from './ProjectPage.module.css';

export default function MazeTravellerContent() {
  return (
    <div className={styles.richContent}>

      {/* Subtitle + date + description + role + tags */}
      <p className={styles.subtitle}>An Autonomous Line Following Robot that Traverses Through a Maze</p>
      <p className={styles.metaDate}>Oct 2019 – Dec 2019</p>

      <p className={styles.sectionBody} style={{ marginTop: '24px' }}>
        As part of the course 'Service Robotics' taken on my exchange semester at Lund University I
        collaborated with a team of four engineering students to design and program a line following, maze
        solving robot. The objective of the robot was to traverse a maze and pick up cylinders along the way
        within a time frame of 5 minutes, to model a search and rescue robot. An interesting part of this
        project also came with collaborating with mechanical engineering students from three different
        countries and seeing how we could work together with our different approaches to completing projects.
      </p>

      <p className={styles.sectionBody} style={{ marginTop: '16px' }}>
        <strong>Role:</strong> I was responsible for integrating sensors into the body of the robot, along
        with the testing and implementation of the path planning algorithm.
      </p>

      <div className={styles.tags} style={{ marginTop: '24px' }}>
        {['Arduino', 'Mobile Robots', 'Search & Rescue', 'Prototyping', 'Fabrication'].map((tag) => (
          <span key={tag} className={styles.tag}>{tag}</span>
        ))}
      </div>

      <hr className={styles.divider} />

      {/* 01. Project Plan */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>01.</span>
          <h2 className={styles.sectionTitle}>Project Plan</h2>
        </div>
        <p className={styles.sectionBody}>The project was broken down into 3 main areas to be solved:</p>
        <ul className={styles.conceptList}>
          <li>Design of robot body &amp; cylinder rescue mechanism</li>
          <li>Creating the path planning algorithm</li>
          <li>Integration and testing of the code and sensors</li>
          <li>Search &amp; Rescue attempt</li>
        </ul>
        <div className={styles.imagePlaceholder}>[ project plan / overview image ]</div>
      </section>

      <hr className={styles.divider} />

      {/* 02. Design of Body */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>02.</span>
          <h2 className={styles.sectionTitle}>Design of Body</h2>
        </div>
        <p className={styles.sectionBody}>
          The body of the robot had to have enough space to carry 3 cylinders in the back along with the
          Arduino, sensors and battery pack. The gripping mechanism had to be able to lift the cylinder.
        </p>
        <div className={styles.imagePlaceholder}>[ robot body images ]</div>
      </section>

      <hr className={styles.divider} />

      {/* 03. Path Planning */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>03.</span>
          <h2 className={styles.sectionTitle}>Path Planning</h2>
        </div>
        <p className={styles.sectionBody}>
          The robot used reflectance sensors on the bottom to detect where the lines were, and what sort of
          junction it was at in order to take the correct turns which were pre-planned. The robot had distance
          sensors on the sides and in the front, in order to deal with the cases where the line disappeared.
        </p>
        <p className={styles.sectionBody}>
          The first cylinder location was known and it was decided that it would be rescued first before
          searching for the other cylinders.
        </p>
        <div className={styles.imagePlaceholder}>[ path planning diagram ]</div>
      </section>

      <hr className={styles.divider} />

      {/* 04. Testing & Integration */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>04.</span>
          <h2 className={styles.sectionTitle}>Testing &amp; Integration</h2>
        </div>
        <p className={styles.sectionBody}>
          Implementing the sensors with the laser-cut body and testing the planning algorithm took the
          longest. The reflectance sensors had to be calibrated and a bad calibration could result in the
          black and white parts not being recognized correctly.
        </p>
        <p className={styles.sectionBody}>The robot contains the following electronics:</p>
        <ul className={styles.conceptList}>
          <li>2 × continuous rotation servos</li>
          <li>2 × 80 degree servos for the gripper</li>
          <li>5 × analog reflectance sensors</li>
          <li>3 × ultrasonic distance sensors</li>
          <li>1 × microswitch on the front</li>
        </ul>
        <div className={styles.imagePlaceholder}>[ testing / integration images ]</div>
      </section>

      <hr className={styles.divider} />

      {/* 05. Final Maze Attempt */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>05.</span>
          <h2 className={styles.sectionTitle}>Final Maze Attempt</h2>
        </div>
        <p className={styles.sectionBody}>
          After finalizing the physical body of the robot and securing all the sensors on the robot, the
          final maze rescue was attempted.
        </p>
        <p className={styles.sectionBody}>
          Watch the video below (sped up) to see the robot in action.
        </p>
        <div className={styles.imagePlaceholder}>[ video ]</div>
      </section>

    </div>
  );
}
