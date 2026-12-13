import { schoolMotto, schoolNameHindi } from "../lib/school-profile";

const values = [
  ["Integrity", "Be honest, stand up for what is right and take responsibility for your actions."],
  ["Respect and inclusivity", "Treat people of every faith, language and background with respect."],
  ["Curiosity and innovation", "Welcome new ideas, ask questions and keep learning."],
  ["Discipline and empathy", "Value punctuality and consider how others feel."],
];

export default function SchoolAbout() {
  return (
    <section className="school-details" id="school-profile">
      <p lang="hi">{schoolNameHindi}</p>
      <h2>{schoolMotto}</h2>
      <dl className="school-facts">
        <div><dt>Board</dt><dd>Madhya Pradesh State Board</dd></div>
        <div><dt>Teaching medium</dt><dd>English</dd></div>
        <div><dt>Classes offered</dt><dd>Nursery to Class 12</dd></div>
        <div><dt>Location</dt><dd>Sadar, Betul, Madhya Pradesh</dd></div>
      </dl>
      <h2>School leadership</h2>
      <div className="school-leadership-grid">
        <figure className="school-leadership-card">
          <img className="school-leadership-principal" src="/school-media/campus/principal-portrait.webp" alt="Mrs. Lalita Deshmukh seated at her desk" width={960} height={1280} loading="lazy" />
          <figcaption>
            <p>Principal</p>
            <h3>Mrs. Lalita Deshmukh</h3>
          </figcaption>
        </figure>
        <figure className="school-leadership-card">
          <img src="/school-media/campus/director-portrait.webp" alt="Mr. Sanjay Balapure seated at his desk" width={1280} height={853} loading="lazy" />
          <figcaption>
            <p>Director</p>
            <h3>Mr. Sanjay Balapure</h3>
          </figcaption>
        </figure>
      </div>
      <div className="school-details-grid">
        <article>
          <h3>Our vision</h3>
          <p>Prepare children for the future through knowledge, strong character and modern skills. Recognise each child’s talents and help students become responsible, independent citizens who approach problems with curiosity and empathy.</p>
        </article>
        <article>
          <h3>Our mission</h3>
          <p>Build understanding through practical, play-based learning, ethical values and thoughtful use of technology. Create a safe, positive environment where students can ask questions freely, and work with parents to support each child’s development.</p>
        </article>
      </div>
      <h2>Our values</h2>
      <div className="school-details-grid">
        {values.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}
      </div>
    </section>
  );
}
