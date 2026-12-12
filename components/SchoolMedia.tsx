import { learningHighlights, schoolVideos } from "../lib/school-profile";

export function SchoolVideo({ id }: { id: (typeof schoolVideos)[number]["id"] }) {
  const clip = schoolVideos.find((video) => video.id === id)!;
  const path = `/school-media/${id}`;

  return (
    <figure className="school-video">
      <video controls playsInline preload="none" poster={`${path}.webp`} aria-label={clip.title}>
        <source src={`${path}.mp4`} type="video/mp4" />
        <a href={`${path}.mp4`}>Open {clip.title}</a>
      </video>
      <figcaption>{clip.title}</figcaption>
    </figure>
  );
}

export function SchoolVideoGallery() {
  return (
    <section className="school-details" id="school-videos">
      <h2>School videos</h2>
      <div className="school-video-grid">
        {schoolVideos.map(({ id }) => <SchoolVideo key={id} id={id} />)}
      </div>
    </section>
  );
}

export function LearningHighlights({ showVideo = false }: { showVideo?: boolean }) {
  return (
    <section className="school-details" id="smart-classrooms">
      <h2>Smart classrooms and active learning</h2>
      <div className="school-details-grid">
        {learningHighlights.map(([title, description]) => (
          <article key={title}><h3>{title}</h3><p>{description}</p></article>
        ))}
      </div>
      {showVideo && <SchoolVideo id="smart-class" />}
    </section>
  );
}
