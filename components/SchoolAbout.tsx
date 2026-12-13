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
      <div className="school-details-grid">
        <article><img src="/school-media/campus/principal-portrait.webp" alt="Principal Mrs. Lalita Deshmukh" width={300} height={400} loading="lazy" style={{width:"100%",maxWidth:300,height:"auto",borderRadius:12,marginBottom:16}}/><h3>Mrs. Lalita Deshmukh</h3><p>Principal</p></article>
        <article><h3>Mr. Sanjay Balapure</h3><p>Director</p></article>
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
