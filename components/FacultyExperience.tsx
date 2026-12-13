import SchoolLeadership from "./SchoolLeadership";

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
          <p>Meet the school leadership and explore English-medium teaching from Nursery to Class 12 under the Madhya Pradesh State Board.</p>
          <a href="#faculty-leadership" className="gold-button">Meet our leadership</a>
        </div>
      </section>

      <section className="faculty-wrap faculty-leadership" id="faculty-leadership" aria-labelledby="faculty-leadership-title">
        <h2 id="faculty-leadership-title">School leadership</h2>
        <SchoolLeadership />
        <a href="/about#school-profile">Explore the school’s vision and values <span aria-hidden="true">→</span></a>
      </section>

      <section className="faculty-stages" aria-labelledby="faculty-stages-title">
        <div className="faculty-wrap">
          <h2 id="faculty-stages-title">Teaching across school years</h2>
          <p>Our teachers use digital smart boards, guided practice and hands-on activities to help students participate and understand what they learn.</p>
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
