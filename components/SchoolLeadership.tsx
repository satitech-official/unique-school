export default function SchoolLeadership() {
  return (
    <div className="school-leadership-grid">
      <figure className="school-leadership-card">
        <img className="school-leadership-principal" src="/school-media/campus/principal-portrait.webp" alt="Mrs. Lalita Deshmukh seated at her desk" width={960} height={1280} loading="lazy" />
        <figcaption>
          <p>Principal</p>
          <h3>Mrs. Lalita Deshmukh</h3>
        </figcaption>
      </figure>
    </div>
  );
}

const committeeMembers = [
  { name: "Mr. Sanjay Balapure", role: "Director", image: "director-portrait", width: 1280, height: 853 },
  { name: "Mr. Kamlesh Gadekar", role: "Secretary", image: "kamlesh-gadekar", width: 720, height: 920 },
  { name: "Mr. Nirgun Deshmukh", role: "Treasurer", image: "nirgun-deshmukh", width: 853, height: 1280 },
  { name: "Mr. Krishna Khashdev", role: "Samiti Member · Principal, VVM College", image: "krishna-khashdev", width: 381, height: 492 },
  { name: "Mr. Vijay Sable", role: "Samiti Member", image: "samiti-member-b", width: 440, height: 480 },
] as const;

export function SchoolCommittee() {
  return (
    <section id="school-samiti" aria-labelledby="school-samiti-title">
      <h2 id="school-samiti-title">School Management Committee (Samiti)</h2>
      <div className="school-leadership-grid">
        {committeeMembers.map(({ name, role, image, width, height }) => (
          <figure className="school-leadership-card" key={image}>
            <img src={`/school-media/campus/${image}.webp`} alt="" width={width} height={height} loading="lazy" />
            <figcaption>
              {name && <p>{role}</p>}
              <h3>{name || role}</h3>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
