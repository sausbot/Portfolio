import styles from './ProjectPage.module.css';

export default function MomifyContent() {
  return (
    <div className={styles.richContent}>

      <p className={styles.subtitle}>A Voice Assistant to Help New Mothers Manage Their Sleep</p>
      <p className={styles.metaDate}>February 2022 – June 2022</p>

      <p className={styles.sectionBody} style={{ marginTop: '24px' }}>
        This project was carried out by four students at the University of Zurich for the Human Computer
        Interaction course. The aim of the project was to select a target group, and design a user-centric
        application to help them solve a health and wellness related challenge in their lives.
      </p>

      <p className={styles.sectionBody} style={{ marginTop: '16px' }}>
        The target group selected was new mothers. New mothers not only go through the stress of caring for
        a baby, but their bodies go through significant changes during the early stages of motherhood. It is
        estimated that new mothers get between 5 to 6 hours of sleep a night, when most adults should get
        between 7 to 9 hours. When considering that most parents only return to their pre-pregnancy sleep
        cycle when their child is around 6 years old, this leaves parents with years of unregulated sleeping
        patterns.
      </p>

      <p className={styles.sectionBody} style={{ marginTop: '16px' }}>
        <strong>Role:</strong> Concept Design, Software Developer
      </p>

      <div className={styles.tags} style={{ marginTop: '24px' }}>
        {['UX Design', 'Interaction Design', 'Prototyping', 'Health & Wellness'].map((tag) => (
          <span key={tag} className={styles.tag}>{tag}</span>
        ))}
      </div>

      <hr className={styles.divider} />

      {/* 01. User Interviews */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>01.</span>
          <h2 className={styles.sectionTitle}>User Interviews</h2>
        </div>
        <p className={styles.sectionBody}>
          An unstructured interview using a structured interview protocol was conducted with four
          participants from the target user group. An affinity analysis was used to collect common themes
          from the interviews.
        </p>
        <ul className={styles.conceptList}>
          <li>Participant 1: Early 30s, Canada, two children</li>
          <li>Participant 2: Early 30s, Switzerland, two children</li>
          <li>Participant 3: Late 20s, Rwanda, one child</li>
          <li>Participant 4: Late 20s, Switzerland, one child</li>
        </ul>
        <div className={styles.imagePlaceholder}>[ interview protocol / affinity analysis ]</div>
      </section>

      <hr className={styles.divider} />

      {/* 02. Problem Space & Brainstorm */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>02.</span>
          <h2 className={styles.sectionTitle}>Problem Space &amp; Brainstorm</h2>
        </div>
        <p className={styles.sectionBody}>
          From the interviews a more structured problem space could be defined. A brainstorm was performed
          to group ideas based on the themes from the interviews.
        </p>
        <p className={styles.sectionBody}>
          Common ideas emerged surrounding the best ways to learn, connecting with professionals, apps they
          used, a lack of sociability, various gadgets with pros and cons, and issues with environment and
          lighting throughout the night when getting up to care for their babies.
        </p>
        <div className={styles.imagePlaceholder}>[ brainstorm images ]</div>
      </section>

      <hr className={styles.divider} />

      {/* 03. Current Approaches */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>03.</span>
          <h2 className={styles.sectionTitle}>Current Approaches</h2>
        </div>
        <p className={styles.sectionBody}>
          Before refining design ideas, state of the art research was done to find out about current
          approaches relating to sleep management of new mothers and their babies.
        </p>
        <ul className={styles.conceptList}>
          <li>Books on sleep training</li>
          <li>Apps for logging and predicting sleep schedules</li>
          <li>Courses from professionals (midwives, nurses)</li>
          <li>Hiring a sleep consultant</li>
          <li>Smart baby monitors, some with AI image analysis</li>
        </ul>
        <div className={styles.imagePlaceholder}>[ state of the art examples ]</div>
      </section>

      <hr className={styles.divider} />

      {/* 04. UX Goals & Usability Goals */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>04.</span>
          <h2 className={styles.sectionTitle}>UX Goals &amp; Usability Goals</h2>
        </div>

        <p className={styles.sectionBody}><strong>Usability Goals</strong></p>
        <ul className={styles.conceptList}>
          <li>The design should be learnable</li>
          <li>The design should be memorable</li>
          <li>The design should be effective</li>
        </ul>

        <p className={styles.sectionBody}><strong>User Experience Goals</strong></p>
        <ul className={styles.conceptList}>
          <li>The design should enhance sociability</li>
          <li>The design should provide motivation</li>
          <li>The design should be relaxing</li>
        </ul>
      </section>

      <hr className={styles.divider} />

      {/* 05. Lo-fi Prototypes */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>05.</span>
          <h2 className={styles.sectionTitle}>Lo-fi Prototypes</h2>
        </div>
        <p className={styles.sectionBody}>
          Three concepts were selected from the affinity analysis brainstorm and turned into lo-fi
          prototypes:
        </p>
        <ul className={styles.conceptList}>
          <li>A) The Sleep Boot</li>
          <li>B) The Voice Assistant</li>
          <li>C) The Robot Crib</li>
        </ul>
        <div className={styles.imagePlaceholder}>[ lo-fi prototype images ]</div>
      </section>

      <hr className={styles.divider} />

      {/* 06. Requirements Definition */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>06.</span>
          <h2 className={styles.sectionTitle}>Requirements Definition</h2>
        </div>
        <p className={styles.sectionBody}>
          A requirement is a statement about a product that specifies what it is expected to do or how it
          will perform. The group defined 15 requirements across functional, data, environmental, and UX
          categories.
        </p>
        <ul className={styles.conceptList}>
          <li>Device should be no larger than 15 cm × 10 cm × 20 cm</li>
          <li>The device should listen for voice input and respond appropriately</li>
          <li>The voice interface should be intuitive for a large majority of users</li>
          <li>Users should be able to ask for help or guidance about features</li>
          <li>The device should help parents fall asleep through ASMR sounds and guided meditation</li>
          <li>The device should help babies fall asleep through lullabies, sounds, and storytelling</li>
          <li>Users should know when the interface is activated by light or sound</li>
          <li>Activation command: "Hey Dina"</li>
          <li>Device should respond within 1–2 seconds of activation</li>
          <li>Device should provide temperature and humidity information</li>
          <li>Basic functionality should require no technical knowledge</li>
          <li>Information provided should be clear, accurate, and concise</li>
          <li>Variable settings for light intensity, volume, and verbosity</li>
          <li>The device should look and sound inviting</li>
          <li>The device should be enjoyable to use</li>
        </ul>
      </section>

      <hr className={styles.divider} />

      {/* 07. Final Design */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>07.</span>
          <h2 className={styles.sectionTitle}>Final Design</h2>
        </div>
        <p className={styles.sectionBody}>
          Based on feedback from end-users, the Voice Assistant was chosen as the final design.
        </p>
        <p className={styles.sectionBody}>
          The voice assistant would be a two-part physical device — one part with the parent and one with
          the baby. It would have all the capabilities of a baby monitor, while also providing tips and
          automated settings to help both the baby and mother fall asleep.
        </p>
        <div className={styles.imagePlaceholder}>[ final design images ]</div>
      </section>

      <hr className={styles.divider} />

      {/* 08. Usability Testing */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>08.</span>
          <h2 className={styles.sectionTitle}>Usability Testing</h2>
        </div>
        <p className={styles.sectionBody}>
          Two phases of testing occurred: an expert usability test using a Cognitive Walkthrough, and an
          end-user usability test through the Think Aloud method.
        </p>
        <p className={styles.sectionBody}>
          For the Cognitive Walkthrough, the software prototype was modified and hosted on Google Colab to
          provide step-by-step instructions for 5 interactions. 6 experts from the HCI course answered four
          questions about each interaction.
        </p>
        <p className={styles.sectionBody}>
          For the Think Aloud exercise, one end-user explained what they were doing and what their
          intentions were as they carried out each interaction.
        </p>
        <div className={styles.imagePlaceholder}>[ cognitive walkthrough / think aloud results ]</div>
      </section>

      <hr className={styles.divider} />

      {/* 09. Results & Future Work */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNum}>09.</span>
          <h2 className={styles.sectionTitle}>Results &amp; Future Work</h2>
        </div>
        <p className={styles.sectionBody}>
          Voice assistants show great potential to help new mothers manage their sleep, and there is
          definitely room for innovation with regards to technology for this target group.
        </p>
        <p className={styles.sectionBody}>
          To make Dina better and more sociable, her voice and personality could be more unique and
          human-like. Another important improvement is limiting the number of options provided via a voice
          interface while still delivering detailed information.
        </p>
      </section>

    </div>
  );
}
