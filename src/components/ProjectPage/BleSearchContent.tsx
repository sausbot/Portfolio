import styles from './ProjectPage.module.css';

export default function BleSearchContent() {
  return (
    <div className={styles.richContent}>

      <p className={styles.subtitle}>Thesis: Indoor Positioning System for Multi-Person Robot Search in Human-Centric Environments</p>
      <p className={styles.metaDate}>Jan 2020 – April 2020</p>

      <p className={styles.sectionBody} style={{ marginTop: '24px' }}>
        The following research was carried out at the Autonomous Systems &amp; Biomechatronics Lab at the
        University of Toronto in Professor Goldie Nejat's group. The work was centered around the design
        and implementation of an Indoor Positioning System (IPS) for use in a long-term care facility,
        where mobile robots will be deployed in order to assist in the mental stimulation of elderly
        patrons. Path planning and appropriate schedules are necessary for deploying robots at appropriate
        times for starting activities. In this way, an IPS can be used to collect real-time localization
        data and generate schedules based on this information.
      </p>

      <div className={styles.tags} style={{ marginTop: '24px' }}>
        {['Undergraduate Thesis', 'Bluetooth', 'Indoor Positioning System', 'Human-Centric Design'].map((tag) => (
          <span key={tag} className={styles.tag}>{tag}</span>
        ))}
      </div>

      <hr className={styles.divider} />

      {/* Research Abstract */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>01.</span>
          <h2 className={styles.sectionTitle}>Research Abstract</h2>
        </div>
        <p className={styles.sectionBody}>
          The following research is centered around the design and implementation of an Indoor Positioning
          System (IPS) for use in a human-centric environment, namely a long-term care facility where
          mobile robots will be deployed in order to assist in the mental stimulation of elderly patrons.
          Path planning and appropriate schedules will be created for the robots to be deployed at
          appropriate times for starting activities. In this way, an IPS can be used to gather data on
          user locations in order to collect real-time localization data.
        </p>
      </section>

      <hr className={styles.divider} />

      {/* System Design */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>02.</span>
          <h2 className={styles.sectionTitle}>System Design</h2>
        </div>
        <p className={styles.sectionBody}>
          The intended approach was to place a Raspberry Pi Zero W in each room to identify whether an
          elderly patron was present. Each patron would carry a small Nut Tag containing a BLE chip,
          integrated into the wristbands worn by everyone in the facility.
        </p>
        <p className={styles.sectionBody}>
          The Received Signal Strength Indicator (RSSI) values for each Nut Tag were parsed and converted
          into distance measurements using the known relationship between RSSI and distance. Distances from
          each Raspberry Pi were then compared per tag to associate a tag with a room and generate the
          necessary data points.
        </p>

        <p className={styles.sectionBody}><strong>Hardware</strong></p>
        <ul className={styles.conceptList}>
          <li>Raspberry Pi Zero W (per room)</li>
          <li>Nut Tags with BLE chips</li>
          <li>Patron wristbands</li>
        </ul>

        <p className={styles.sectionBody}><strong>Data Points Generated</strong></p>
        <ul className={styles.conceptList}>
          <li>User identifier</li>
          <li>Room assignment</li>
          <li>Start time of occupancy</li>
        </ul>

        <div className={styles.imagePlaceholder}>[ system architecture diagram ]</div>
      </section>

      <hr className={styles.divider} />

      {/* Integration */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>03.</span>
          <h2 className={styles.sectionTitle}>Integration</h2>
        </div>
        <p className={styles.sectionBody}>
          The generated data points — specifying <em>&#123;user, room, start time&#125;</em> — were sent to a
          server log for integration with the robot path planning algorithms. This allowed the robots to
          build awareness of patron locations in real time and adapt their schedules accordingly.
        </p>
        <div className={styles.imagePlaceholder}>[ implementation / results images ]</div>
      </section>

    </div>
  );
}
