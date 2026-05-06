import styles from './ProjectPage.module.css';

export default function GestureLightContent() {
  return (
    <div className={styles.richContent}>

      {/* Subtitle + date + description + role + tags */}
      <p className={styles.subtitle}>A Gesture Controlled Mobile Robot for Visualizing American Sign Language</p>
      <p className={styles.metaDate}>Jan 2020 – April 2020</p>

      <p className={styles.sectionBody} style={{ marginTop: '24px' }}>
        This project was created as part of the course Microcontrollers and Embedded Microprocessors. The
        aim of this project was to utilize a microcontroller to create a non-trivial embedded system. My
        group chose to conceptualize a gesture-controlled mobile robot to examine how hand motions
        corresponding to American Sign Language (ASL) emotions can be expressed through a robot using light
        and motion. The display of emotions using haptics, light and sound would act as an experiment in
        helping users to visualize sign language, along with learning sign language in an interactive way.
      </p>

      <p className={styles.sectionBody} style={{ marginTop: '16px' }}>
        For interpreting the hand gestures, the group decided to use an Arduino Nano microcontroller with
        flex sensors and IMU sensors. This would interface with the mobile robot using Bluetooth. The mobile
        robot would be controlled by an Arduino Uno microcontroller, and include a LED matrix and a wheeled
        body frame.
      </p>

      <p className={styles.sectionBody} style={{ marginTop: '16px' }}>
        <strong>Role:</strong> I was responsible for creating the CAD model, electronics layout and testing,
        and developing the concept for how the user will interact with the mobile robot.
      </p>

      <div className={styles.tags} style={{ marginTop: '24px' }}>
        {['Mobile Robots', 'Embedded Systems', 'Microcontrollers', 'Sensors', 'Haptics'].map((tag) => (
          <span key={tag} className={styles.tag}>{tag}</span>
        ))}
      </div>

      <hr className={styles.divider} />

      {/* 01. Research */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>01.</span>
          <h2 className={styles.sectionTitle}>Research</h2>
        </div>
        <p className={styles.sectionBody}>
          We looked into common ASL hand motions and through brainstorming activities mapped them to visual
          motions.
        </p>
        <p className={styles.sectionBody}>
          Thinking about how to display emotion through haptics, light and motion visualized through a robot,
          while also keeping in mind which sensors can be used to read hand positions.
        </p>
        <div className={styles.imagePlaceholder}>[ research / brainstorming images ]</div>
      </section>

      <hr className={styles.divider} />

      {/* 02. Sensor Selection */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>02.</span>
          <h2 className={styles.sectionTitle}>Sensor Selection</h2>
        </div>
        <p className={styles.sectionBody}>
          The main designs to consider were the body of the robot and the glove which would be used to
          control the robot.
        </p>

        <div className={styles.reqGrid}>
          <div className={styles.reqColumn}>
            <h3 className={styles.reqColumnTitle}>Gesture Controlled Glove</h3>
            <ul className={styles.conceptList}>
              <li>4 × flex sensors</li>
              <li>1 × Bluetooth module</li>
              <li>1 × Accelerometer Gyroscope module</li>
            </ul>
          </div>
          <div className={styles.reqColumn}>
            <h3 className={styles.reqColumnTitle}>Mobile Robot</h3>
            <ul className={styles.conceptList}>
              <li>1 × Bluetooth module</li>
              <li>2 × servos</li>
              <li>1 × LED screen</li>
            </ul>
          </div>
        </div>

        <div className={styles.imagePlaceholder}>[ Fritzing diagram ]</div>
      </section>

      <hr className={styles.divider} />

      {/* 03. Physical Design */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>03.</span>
          <h2 className={styles.sectionTitle}>Physical Design</h2>
        </div>
        <p className={styles.sectionBody}>
          The physical design was made to look inviting and friendly, as it is intended to be used for
          children. When designing for children the aesthetics should be simple and inviting to use.
        </p>
        <p className={styles.sectionBody}>
          The CAD model shows the body of the robot and the placement of the electronics.
        </p>
        <p className={styles.sectionBody}>
          The LED screen on the front of the robot will display "emotions" corresponding to the various sign
          language gestures.
        </p>
        <div className={styles.imagePlaceholder}>[ CAD model images ]</div>
      </section>

    </div>
  );
}
