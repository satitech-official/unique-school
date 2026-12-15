const teacherDesignations = {
  PRT: "Part-time Teacher (PRT)",
  TGT: "Trained Graduate Teacher (TGT)",
  "TGT Coordinator": "Trained Graduate Teacher and Coordinator",
  PPRT: "Pre-Primary Teacher (PPRT)",
} as const;

const teachers = [
  {"name":"Mr. Nawalkishor Harode","designation":"PRT","subject":"","qualification":"B.Sc. (Mathematics), D.Ed.","experience":4,"portrait":"nawalkishor-harode"},
  {"name":"Kanchan Gayakwad","designation":"PRT","subject":"Mathematics","qualification":"M.Sc. (Mathematics)","experience":6,"portrait":"kanchan-gayakwad"},
  {"name":"Vaishali Gangare","designation":"PRT","subject":"","qualification":"M.Sc. (Mathematical Science)","experience":2,"portrait":"vaishali-gangare"},
  {"name":"Ishita Pawar","designation":"PRT","subject":"","qualification":"B.Sc. (Industrial Chemistry), B.Ed.","experience":1,"portrait":"ishita-pawar"},
  {"name":"Madhuri Ghodki","designation":"PRT","subject":"","qualification":"M.Sc. (Zoology), B.Ed., PGDCA","experience":9,"portrait":"madhuri-ghodki"},
  {"name":"Sweta Dounde","designation":"PRT","subject":"English","qualification":"M.A. (English), B.Ed.","experience":10,"portrait":"sweta-dounde"},
  {"name":"Dr. Preetibala Rathore","designation":"PRT","subject":"Home Science","qualification":"Ph.D., B.Ed., PGDCA","experience":9,"portrait":"preetibala-rathore"},
  {"name":"Lavantika Shete","designation":"PRT","subject":"Science","qualification":"B.Sc. (Biology), PGDCA, B.Ed.","experience":12,"portrait":"lavantika-shete"},
  {"name":"Mrs. Kavita Dhote","designation":"TGT Coordinator","subject":"Social Science (Classes 6–8)","qualification":"B.Sc., B.Ed., M.A., PGDCA","experience":15,"portrait":"kavita-dhote"},
  {"name":"Mrs. Neelima Bais","designation":"TGT","subject":"Science (Classes 6–8)","qualification":"B.Sc., D.El.Ed.","experience":15,"portrait":"neelima-bais"},
  {"name":"Tanisha Yadav","designation":"TGT","subject":"English","qualification":"B.Sc., B.Ed.","experience":3,"portrait":"tanisha-yadav"},
  {"name":"Mrs. Sushma Rani Verma","designation":"TGT","subject":"Hindi","qualification":"B.H.Sc., B.Ed., M.A. (Hindi Literature)","experience":10,"portrait":"sushma-rani-verma"},
  {"name":"Akanksha Pawar","designation":"TGT","subject":"Mathematics","qualification":"B.Sc. (Computer Science), B.Ed., M.Sc. (Computer Science)","experience":4,"portrait":"akanksha-pawar"},
  {"name":"Pooja Dhote","designation":"PPRT","subject":"English, EVS","qualification":"BCA, D.Ed.","experience":10,"portrait":"pooja-dhote"},
  {"name":"Archana Sable","designation":"PPRT","subject":"Hindi, Mathematics","qualification":"B.A.","experience":8,"portrait":"archana-sable"},
  {"name":"Sangeeta Verma","designation":"PPRT","subject":"Hindi, Mathematics","qualification":"M.A., M.Phil. (Sociology)","experience":8,"portrait":"sangeeta-verma"},
  {"name":"Swarna Rane","designation":"PPRT","subject":"English, EVS","qualification":"B.Sc., D.Ed.","experience":10,"portrait":"swarna-rane"},
  {"name":"Santoshi Gawande","designation":"PPRT","subject":"All subjects","qualification":"B.A.","experience":8,"portrait":"santoshi-gawande"},
] as const;

const postgraduateTeachers: ReadonlyArray<readonly [name: string, subject: string, portrait?: string]> = [
  ["Kanishka Mahale","","kanishka-mahale"],
  ["Palak Pawar","","palak-pawar"],
  ["Mrs. Laxmi Jharbade","","laxmi-jharbade"],
  ["Deepika Sharma","","deepika-sharma"],
  ["Kanta Dhote","","kanta-dhote"],
  ["Rohit Kahar","Economics","rohit-kahar"],
  ["Nisha Gayakwad / Dongre","Biology","nisha-gayakwad-dongre"],
  ["Vijay Pawar","Physics","vijay-pawar"],
  ["Nishant Dani","Chemistry"],
  ["Nishanshu Khandagre","Mathematics"],
  ["Suraj Kumar Mandre","Accountancy","suraj-kumar-mandre"],
];

const teachingStages = [
  {
    title: "Early years",
    grades: "Nursery and kindergarten",
    description: "Play, stories, conversation and hands-on activities help children settle into school and build early learning habits.",
  },
  {
    title: "Primary and middle school",
    grades: "Classes 1–8",
    description: "Teachers build understanding through classroom discussion, guided practice and age-appropriate activities.",
  },
  {
    title: "Secondary and higher secondary",
    grades: "Classes 9–12",
    description: "Subject teachers help students deepen their understanding, develop independent study habits and prepare for assessments.",
  },
];

function StaffPortrait({ portrait }: { portrait: string }) {
  return (
    <img
      src={`/school-media/faculty/${portrait}.webp`}
      alt=""
      loading="lazy"
      style={{ display: "block", width: "100%", aspectRatio: portrait === "suraj-kumar-mandre" ? "3 / 4" : "4 / 3", objectFit: "cover", objectPosition: "center top", marginBottom: "1rem" }}
    />
  );
}

export default function FacultyExperience() {
  return (
    <main className="faculty-page">
      <section className="faculty-hero">
        <img src="/school-media/gallery/staff-celebration.webp" alt="" fetchPriority="high" />
        <div className="faculty-wrap">
          <p className="faculty-eyebrow">Unique Higher Secondary School</p>
          <h1>Our faculty</h1>
          <p>Meet the principal and explore English-medium teaching from Nursery to Class 12 under the Madhya Pradesh State Board.</p>
          <a href="#faculty-leadership" className="gold-button">Meet the principal</a>
        </div>
      </section>

      <section className="faculty-wrap faculty-leadership" id="faculty-leadership" aria-labelledby="faculty-leadership-title">
        <div className="faculty-principal-card">
          <img src="/school-media/campus/principal-portrait.webp" alt="" width={960} height={1280} loading="lazy" />
          <div>
            <p className="faculty-eyebrow">Principal</p>
            <h2 id="faculty-leadership-title">Mrs. Lalita Deshmukh</h2>
            <a href="/about#principals-welcome">Read the Principal’s welcome <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <section className="faculty-wrap faculty-leadership" id="school-staff" aria-labelledby="school-staff-title">
        <h2 id="school-staff-title">Our school staff</h2>
        <img src="/school-media/gallery/staff-celebration.webp" alt="Unique School staff in front of the school event backdrop" width={1600} height={1200} loading="lazy" style={{ display: "block", width: "100%", height: "auto" }} />
        <img src="/school-media/gallery/staff-courtyard-event.webp" alt="School staff in front of a decorated courtyard stage" width={1536} height={1152} loading="lazy" style={{ display: "block", width: "100%", height: "auto", marginTop: "1rem" }} />
        <img src="/school-media/gallery/staff-ganesh-celebration.webp" alt="School staff at a Ganesh celebration" width={1536} height={695} loading="lazy" style={{ display: "block", width: "100%", height: "auto", marginTop: "1rem" }} />
      </section>

      <section className="faculty-wrap faculty-leadership" id="administrative-staff" aria-labelledby="administrative-staff-title">
        <h2 id="administrative-staff-title">Administrative staff</h2>
        <div className="faculty-stage-grid">
          <article>
            <img
              src="/school-media/faculty/sarita-suryawanshi-portrait.webp"
              alt=""
              width={1109}
              height={1200}
              loading="lazy"
              style={{ display: "block", width: "100%", height: "auto", marginBottom: "1rem" }}
            />
            <p className="faculty-eyebrow">Accountant</p>
            <h3>Sarita Suryawanshi</h3>
          </article>
          <article>
            <img
              src="/school-media/faculty/pushpluta-dongre.webp"
              alt=""
              width={252}
              height={336}
              loading="lazy"
              style={{ display: "block", width: "100%", height: "auto", marginBottom: "1rem" }}
            />
            <p className="faculty-eyebrow">Coordinator</p>
            <h3>Pushplat Dongre</h3>
          </article>
          <article>
            <StaffPortrait portrait="pooja-dadore" />
            <p className="faculty-eyebrow">Receptionist</p>
            <h3>Pooja Dadore</h3>
          </article>
          <article>
            <p className="faculty-eyebrow">Transport Manager</p>
            <h3>Pankaj Parihar</h3>
          </article>
        </div>
      </section>

      <section className="faculty-wrap faculty-leadership" id="teacher-profiles" aria-labelledby="teacher-profiles-title">
        <h2 id="teacher-profiles-title">Teacher profiles</h2>
        <div className="faculty-stage-grid">
          {postgraduateTeachers.map(([name, subject, portrait]) => (
            <article key={name}>
              {portrait && <StaffPortrait portrait={portrait} />}
              <p className="faculty-eyebrow">Postgraduate Teacher (PGT){subject ? ` · ${subject}` : ""}</p>
              <h3>{name}</h3>
            </article>
          ))}
          {teachers.map(({ name, designation, subject, qualification, experience, portrait }) => (
            <article key={name}>
              {portrait && (
                <img
                  src={`/school-media/faculty/${portrait}.webp`}
                  alt=""
                  loading="lazy"
                  style={{ display: "block", width: "100%", aspectRatio: "4 / 3", objectFit: "cover", objectPosition: "center top", marginBottom: "1rem" }}
                />
              )}
              <p className="faculty-eyebrow">{teacherDesignations[designation]}</p>
              <h3>{name}</h3>
              {subject && <p><strong>Subject</strong> {subject}</p>}
              <p><strong>Qualifications</strong> {qualification}</p>
              <p>{experience} {experience === 1 ? "year" : "years"} of teaching experience</p>
            </article>
          ))}
        </div>
      </section>

      <section className="faculty-stages" aria-labelledby="faculty-stages-title">
        <div className="faculty-wrap">
          <h2 id="faculty-stages-title">Teaching across school years</h2>
          <p>Our 29 teachers use digital smart boards, guided practice and hands-on activities to help students participate and understand what they learn.</p>
          <div className="faculty-stage-grid">
            {teachingStages.map(({ title, grades, description }) => (
              <article key={title}>
                <p className="faculty-eyebrow">{grades}</p>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="faculty-wrap faculty-contact">
        <div>
          <h2>Speak with the school</h2>
          <p>Contact the school office for teacher information or to arrange a meeting.</p>
        </div>
        <a className="gold-button" href="/contact">Contact the school</a>
      </section>
    </main>
  );
}
