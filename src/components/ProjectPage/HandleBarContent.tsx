import styles from './ProjectPage.module.css';

export default function HandleBarContent() {
  return (
    <div className={styles.richContent}>

      <p className={styles.subtitle}>A Stroke Rehabilitation Device</p>
      <p className={styles.metaDate}>May 2017 – June 2017</p>

      <p className={styles.sectionBody} style={{ marginTop: '24px' }}>
        This research project was carried out in the Tangible Interactives Lab at Lund University in Lund,
        Sweden. I was selected to be part of a 2 month research exchange program where I collaborated with
        a partner to design HandleBar. This prototype acts as a training tool, allowing stroke survivors to
        perform rehabilitative training exercises while controlling apps on their phones. The encasement was
        modelled with SolidWorks and Fusion 360. The app was created with Android Studios and integrated
        with an Arduino UNO microcontroller.
      </p>

      <p className={styles.sectionBody} style={{ marginTop: '16px' }}>
        The app utilizes the built-in phone accelerometers to control a tilt menu, and pressure sensors
        located in the handles to select menu options. Additionally, there are linear potentiometers in the
        handles so that when they are stretched, the motion can be mapped to perform additional phone
        functions such as volume control or screen brightness adjustments.
      </p>

      <div className={styles.tags} style={{ marginTop: '24px' }}>
        {['Interaction Design', 'Tangible Interaction', '3D Printing', 'App Development', 'Rehabilitation Devices'].map((tag) => (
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
          Many rehabilitation exercises are uninteresting and patients lose motivation to perform them
          over time.
        </p>
        <p className={styles.sectionBody}>
          State of the art research indicated that stroke rehabilitation devices are very simple and
          repetitive, leaving room for greater innovation in tangible interactive devices.
        </p>
        <div className={styles.imagePlaceholder}>[ research images ]</div>
      </section>

      <hr className={styles.divider} />

      {/* 02. Design */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>02.</span>
          <h2 className={styles.sectionTitle}>Design</h2>
        </div>
        <p className={styles.sectionBody}>
          After brainstorming and generating many different concepts, we settled on the concept of
          HandleBar — a device that would map common rehabilitation exercises to new inputs and outputs
          on a mobile phone encasement and app.
        </p>
        <div className={styles.imagePlaceholder}>[ concept sketches ]</div>
      </section>

      <hr className={styles.divider} />

      {/* 03. Iterate */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>03.</span>
          <h2 className={styles.sectionTitle}>Iterate</h2>
        </div>
        <p className={styles.sectionBody}>
          Physical prototyping with 3D printing requires an iterative process when seeing how pieces
          come together compared to a CAD model.
        </p>
        <p className={styles.sectionBody}>
          SolidWorks and Fusion 360 were used to model the design and improve the ergonomics of the
          handles to fit a human hand comfortably.
        </p>
        <div className={styles.imagePlaceholder}>[ CAD model images ]</div>
      </section>

      <hr className={styles.divider} />

      {/* 04. Mockups */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>04.</span>
          <h2 className={styles.sectionTitle}>Mockups</h2>
        </div>
        <p className={styles.sectionBody}>
          For digital prototyping, Figma was used to create a mockup to visualize the final product.
        </p>
        <p className={styles.sectionBody}>
          Laying out the components of the UI is important to get the look and feel of the design.
          The implemented screens included opening the camera app, playing music, and launching
          Facebook and YouTube apps.
        </p>
        <div className={styles.imagePlaceholder}>[ wireframe / mockup images ]</div>
      </section>

      <hr className={styles.divider} />

      {/* 05. Prototype & Test */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>05.</span>
          <h2 className={styles.sectionTitle}>Prototype &amp; Test</h2>
        </div>
        <p className={styles.sectionBody}>
          The final, working prototype integrated Arduino sensors with mobile phone sensors in order to
          perform rehabilitative exercises in a new and exciting way. The app was programmed in Android
          Studios using Java.
        </p>
        <p className={styles.sectionBody}>
          The prototype consists of a main frame with a spring-loaded arm that secures a phone, along
          with handles containing Arduino pressure sensors and a linear potentiometer. Through
          controlling the phone, stroke patients can perform exercises that improve their grip strength,
          wrist strength and motor skills, all while accessing commonly used phone features.
        </p>
        <div className={styles.imagePlaceholder}>[ prototype photos / video ]</div>
      </section>

    </div>
  );
}
