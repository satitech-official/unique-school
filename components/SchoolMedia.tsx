import { learningHighlights, schoolInstagramReels, schoolVideos } from "../lib/school-profile";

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

const videoCategories = [
  ["Classroom learning and exhibitions",["smart-class","student-presentation","exhibition-highlights","creative-projects","exhibition-opening","student-art-display"], []],
  ["Cultural programmes and celebrations",["cultural-presentation","campus-event","rangoli-display","ceremonial-lamp-lighting","school-stage-address","garba-celebration","student-dance-reel"], []],
  ["Parades and group activities",["group-activity","courtyard-performance","school-parade","house-march","students-campus-procession","campus-group-formation"], [schoolInstagramReels.parade]],
  ["School outings",["school-picnic"], [schoolInstagramReels.trip]],
] as const;

export function SchoolVideoGallery() {
  return (
    <section className="school-details" id="school-videos">
      <h2>School videos</h2>
      {videoCategories.map(([title, ids, reels]) => (
        <section key={title} aria-label={title}>
          <h3>{title}</h3>
          <div className="school-video-grid">
            {ids.map(id => <SchoolVideo key={id} id={id} />)}
            {reels.map(reel => (
              <figure className="school-video" key={reel.url}>
                <figcaption><a href={reel.url} target="_blank" rel="noopener noreferrer">{reel.title} · Watch on Instagram</a></figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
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
