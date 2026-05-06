import styles from './ProjectPage.module.css';

export default function ExhaleContent() {
  return (
    <div className={styles.richContent}>

      {/* Subtitle + date + description + role + tags */}
      <p className={styles.subtitle}>Capstone Project: Redesigned CPAP System for Treating Sleep Apnea</p>
      <p className={styles.metaDate}>Sept 2019 – April 2020</p>

      <p className={styles.sectionBody} style={{ marginTop: '24px' }}>
        Obstructive Sleep Apnea (OSA) is a medical condition affecting over 936 million people worldwide,
        where the upper airway collapses during sleep causing a momentary cessation of breathing. Patients
        must commit to long term treatment in order to improve their quality of life, and prevent associated
        health conditions. The most effective treatment for Sleep Apnea are Continuous Positive Airway
        Pressure (CPAP) machines, however their bulky design makes it difficult for patients to sleep
        comfortably, making user compliance an issue. As part of my final year Capstone Project at the
        University of Toronto, I led a team of four to redesign a CPAP device with a streamlined and
        user-friendly design, in order to mitigate the user compliance issue.
      </p>

      <p className={styles.sectionBody} style={{ marginTop: '16px' }}>
        <strong>Role:</strong> I was responsible for using SolidWorks to model the prototype which was
        fabricated using 3D printing. I worked on the conceptual design, assembly guidelines for mounting
        electronics, along with user research relating to apneic patients. I also acted as the de-facto
        project manager, delegating tasks, creating project plans and keeping track of deadlines, resulting
        in a fully functional prototype.
      </p>

      <div className={styles.tags} style={{ marginTop: '24px' }}>
        {['Conceptual Design', 'Rapid Prototyping', 'Biomedical Equipment', 'Mechanical Engineering', 'Mechatronics'].map((tag) => (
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
          CPAP systems are often viewed as a hindrance to life rather than as a tool to help them.
        </p>
        <p className={styles.sectionBody}>
          State of the art research indicated that the hose attached to the front of current systems makes it
          difficult for patients to move around while they sleep. Varying facial contours can cause air leaks,
          sores, and nasal congestion and prevent efficient treatment. The noise is also often an issue for
          patients and their partners.
        </p>
        <div className={styles.imagePlaceholder}>[ research images ]</div>
      </section>

      <hr className={styles.divider} />

      {/* 02. Requirements */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>02.</span>
          <h2 className={styles.sectionTitle}>Requirements</h2>
        </div>
        <p className={styles.sectionBody}>
          We looked at the stakeholder interests and defined objectives, while putting users at the heart of
          the solution. An improved CPAP solution should be effective while not causing users more distress.
        </p>

        <table className={styles.reqTable}>
          <thead>
            <tr>
              <th>Stakeholders</th>
              <th>Objectives</th>
              <th>Human Factors</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Users / Patients</strong><span>Efficacy while improving comfort and minimizing cost</span></td>
              <td><strong>Minimize AHI Index</strong><span>AHI rating &lt;5 indicates sleep disturbance frequency outside sleep apnea range</span></td>
              <td><strong>Ability to Operate</strong><span>Users understand the technology and are unafraid to operate</span></td>
            </tr>
            <tr>
              <td><strong>Partners</strong><span>Uninterrupted sleep</span></td>
              <td><strong>High Comfort Level</strong><span>6 hours of constant use should not cause pressure, discomfort or irritation</span></td>
              <td><strong>Mental &amp; Emotional State</strong><span>The device adds benefit to the patient's life or causes no change</span></td>
            </tr>
            <tr>
              <td><strong>Doctors</strong><span>Effective treatment</span></td>
              <td><strong>Minimize Noise</strong><span>Noise &lt;30 decibels</span></td>
              <td><strong>Willingness to Use</strong><span>User is motivated to use without prompting</span></td>
            </tr>
            <tr>
              <td><strong>Sleep Technologists</strong><span>Robust and easy to use with minimal instruction</span></td>
              <td><strong>Aesthetics</strong><span>Slim, modern profile that minimally disrupts natural contours of the body</span></td>
              <td><strong>Physical Ability</strong><span>Device requires low physical ability</span></td>
            </tr>
            <tr>
              <td><strong>FDA</strong><span>Regulatory standards</span></td>
              <td><strong>Allow Movement</strong><span>Usable while sleeping on side or back</span></td>
              <td><strong>Sensory Ability</strong><span>See, feel, and identify any labels or switches required to operate</span></td>
            </tr>
          </tbody>
        </table>
      </section>

      <hr className={styles.divider} />

      {/* 03. Design */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>03.</span>
          <h2 className={styles.sectionTitle}>Design</h2>
        </div>
        <p className={styles.sectionBody}>
          After a couple of brainstorming sessions, we came up with four main designs which we ranked against
          our objectives. In the end, the "Athleticwear" CPAP mask concept was selected.
        </p>
        <ul className={styles.conceptList}>
          <li>Athleticwear Mask <span className={styles.selectedTag}>selected</span></li>
          <li>Adhere-to-face Mask</li>
          <li>3D-Printed Visor Mask</li>
          <li>CPAP Pillow</li>
        </ul>
        <div className={styles.imagePlaceholder}>[ concept sketches ]</div>
      </section>

      <hr className={styles.divider} />

      {/* 04. Iterate */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>04.</span>
          <h2 className={styles.sectionTitle}>Iterate</h2>
        </div>
        <p className={styles.sectionBody}>Iterations and improvements were based on:</p>
        <ul className={styles.conceptList}>
          <li>FEM analysis: pressure distribution in CAD model</li>
          <li>Ease of assembly</li>
          <li>Tolerances and dimensions of parts</li>
        </ul>
        <div className={styles.imagePlaceholder}>[ CAD / FEM images ]</div>
      </section>

      <hr className={styles.divider} />

      {/* 05. Prototyping */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>05.</span>
          <h2 className={styles.sectionTitle}>Prototyping</h2>
        </div>
        <p className={styles.sectionBody}>
          The final fully-functioning prototype was assembled. The electronics which included the blower and
          batteries were integrated with the blower encasement and fabric mask overlay.
        </p>
        <div className={styles.imagePlaceholder}>[ prototype photos ]</div>
      </section>

    </div>
  );
}
