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
      <figure className="school-leadership-card">
        <img src="/school-media/campus/director-portrait.webp" alt="Mr. Sanjay Balapure seated at his desk" width={1280} height={853} loading="lazy" />
        <figcaption>
          <p>Director</p>
          <h3>Mr. Sanjay Balapure</h3>
        </figcaption>
      </figure>
    </div>
  );
}
