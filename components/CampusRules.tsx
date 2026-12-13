const rules = [
  [
    "Discipline and behaviour",
    "Respect teachers, staff and other students. Bullying, misbehaviour and abusive language are prohibited."
  ],
  [
    "Punctuality and attendance",
    "Arrive on time and attend regularly. Late entry requires prior permission."
  ],
  [
    "Uniform and ID",
    "Wear the proper uniform and school ID daily. Arrive neat, clean and well-groomed."
  ],
  [
    "Mobile phones and gadgets",
    "Students may not bring mobile phones or electronic gadgets onto campus."
  ],
  [
    "Cleanliness and safety",
    "Keep classrooms and campus clean. Littering, running in corridors, fighting and unsafe activities are prohibited."
  ],
  [
    "School property",
    "Take care of school property. Damage may result in disciplinary action."
  ],
  [
    "Leave",
    "Parents must submit a written application for leave."
  ],
  [
    "Examinations",
    "Cheating and other unfair means are prohibited."
  ],
  [
    "Visitors and discipline",
    "Visitors need permission to enter campus. Breaking campus rules may result in disciplinary action."
  ]
];

export default function CampusRules() {
  return (
    <section className="school-details" id="campus-rules">
      <h2>Campus rules and regulations</h2>
      <div className="school-details-grid">
        {rules.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}
      </div>
    </section>
  );
}
