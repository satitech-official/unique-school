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
        <img src="/school-media/gallery/staff-group.webp" alt="Unique School staff together in the decorated school courtyard" width={1536} height={1152} loading="lazy" style={{ width: "100%", height: "auto" }} />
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
