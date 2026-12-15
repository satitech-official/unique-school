import { SchoolCommittee } from "./SchoolLeadership";
import { schoolMotto } from "../lib/school-profile";

const values = [
  ["Integrity", "Be honest, stand up for what is right and take responsibility for your actions."],
  ["Respect and inclusivity", "Treat people of every faith, language and background with respect."],
  ["Curiosity and innovation", "Welcome new ideas, ask questions and keep learning."],
  ["Discipline and empathy", "Value punctuality and consider how others feel."],
];

export default function SchoolAbout() {
  return (
    <section className="school-details" id="school-profile">
      <h2>{schoolMotto}</h2>
      <dl className="school-facts">
        <div><dt>Board</dt><dd>Madhya Pradesh State Board</dd></div>
        <div><dt>Teaching medium</dt><dd>English</dd></div>
        <div><dt>Classes offered</dt><dd>Nursery to Class 12</dd></div>
        <div><dt>Location</dt><dd>Sadar, Betul, Madhya Pradesh 460001</dd></div>
        <div><dt>Enrolled students</dt><dd>916</dd></div>
        <div><dt>Total teachers</dt><dd>32</dd></div>
      </dl>
      <SchoolCommittee />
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
      <section id="principals-welcome" aria-labelledby="principals-welcome-title">
        <h2 id="principals-welcome-title">Principal’s welcome</h2>
        <div className="school-details-grid">
          <figure className="school-leadership-card">
            <img className="school-leadership-principal" src="/school-media/campus/principal-portrait.webp" alt="Mrs. Lalita Deshmukh" width={960} height={1280} loading="lazy" />
          </figure>
          <article>
            <h3>Welcome to Unique Higher Secondary Public School</h3>
            <p>At Unique Higher Secondary Public School, we believe that education is the key to a brighter future. Our aim is to provide a safe, friendly, and encouraging environment where every student gets the opportunity to learn, grow, explore their talents, and develop a love for learning.</p>
            <p>Along with academic excellence, we focus on teaching strong values, building confidence, encouraging creativity, and developing a sense of responsibility in our students.</p>
            <p>Thank you for placing your trust in us and making us a part of your child’s educational journey.</p>
            <p><strong>Mrs. Lalita Deshmukh</strong><br />Principal</p>
          </article>
        </div>
      </section>
    </section>
  );
}
