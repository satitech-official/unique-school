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
        <img src="/school-media/campus/digital-lesson.webp" alt="" fetchPriority="high" />
        <div className="faculty-wrap">
          <p className="faculty-eyebrow">Unique Higher Secondary School</p>
          <h1>Our faculty</h1>
          <p>Meet the principal and see how our teachers support students from Nursery to Class 12.</p>
          <a href="#faculty-leadership" className="gold-button">Meet the principal</a>
        </div>
      </section>

      <section className="faculty-wrap faculty-leadership" id="faculty-leadership" aria-labelledby="faculty-principal">
        <img src="/school-media/campus/principal-portrait.webp" alt="Principal Mrs. Lalita Deshmukh" width={960} height={1280} loading="lazy" />
        <div>
          <p className="faculty-eyebrow">Principal</p>
          <h2 id="faculty-principal">Mrs. Lalita Deshmukh</h2>
          <p>Mrs. Lalita Deshmukh leads Unique Higher Secondary School in Sadar, Betul. The school’s teaching approach brings together classroom discussion, activity-based learning and digital lessons.</p>
          <a href="/about#school-profile">Explore the school’s vision and values <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="faculty-stages" aria-labelledby="faculty-stages-title">
        <div className="faculty-wrap">
          <h2 id="faculty-stages-title">Teaching across school years</h2>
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
