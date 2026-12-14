"use client";
import { SchoolVideoGallery } from "./SchoolMedia";
import {useCallback,useEffect,useMemo,useState} from "react";

type Photo={id:string;title:string;category:string;image:string;note:string;aspect:"wide"|"tall"|"normal"};
const photos: Photo[] = [
  { id: "staff-group", title: "School staff group photo", category: "Faculty", image: "/school-media/gallery/staff-group.webp", note: "Unique School staff together in the decorated school courtyard", aspect: "wide" },
  {"id":"playground-equipment","title":"School playground equipment","category":"Facilities","note":"Slides and a roundabout in the school playground","aspect":"normal","image":"/school-media/gallery/playground-equipment.webp"},
  {"id":"flag-hoisting","title":"Flag hoisting","category":"Events","note":"Flag-hoisting ceremony in the school courtyard","aspect":"tall","image":"/school-media/gallery/flag-hoisting.webp"},
  {"id":"student-procession","title":"Student procession","category":"Events","note":"Students wearing ceremonial sashes walking in procession","aspect":"tall","image":"/school-media/gallery/student-procession.webp"},
  {"id":"group-dance","title":"Group dance performance","category":"Events","note":"Students performing a group dance at Unique School","aspect":"wide","image":"/school-media/gallery/group-dance.webp"},
  {"id":"staff-celebration","title":"Staff at a school celebration","category":"Events","note":"Staff members gathered at a school celebration","aspect":"normal","image":"/school-media/gallery/staff-celebration.webp"},
  {"id":"student-award-ceremony","title":"Student ceremony with school staff","category":"Events","note":"Students wearing sashes with school staff during a ceremony","aspect":"normal","image":"/school-media/gallery/student-award-ceremony.webp"},
  {"id":"outdoor-trip-moment","title":"Exploring outdoors","category":"School Trips","note":"Students together on a rocky outdoor visit","aspect":"tall","image":"/school-media/gallery/outdoor-trip-moment.webp"},
  {"id":"rocky-trail-group","title":"Group outing","category":"School Trips","note":"School group gathered on a rocky trail","aspect":"normal","image":"/school-media/gallery/rocky-trail-group.webp"},
  {"id":"learning-together","title":"Classmates in the courtyard","category":"Student Life","note":"Students holding schoolbooks and bags in the courtyard","aspect":"normal","image":"/school-media/student-life/learning-together.webp"},
  {"id":"republic-day-stage","title":"Republic Day stage programme","category":"Events","image":"/school-media/gallery/republic-day-stage.webp","note":"Students gathered on the decorated Republic Day stage","aspect":"normal"},
  {"id":"school-inauguration","title":"Ribbon-cutting ceremony","category":"Events","image":"/school-media/gallery/school-inauguration.webp","note":"School community gathered for a ribbon-cutting ceremony","aspect":"normal"},
  {"id":"ceremony-address","title":"School ceremony address","category":"Events","image":"/school-media/gallery/ceremony-address.webp","note":"A speaker at the podium during a school ceremony","aspect":"normal"},
  {"id":"student-recognition","title":"Student ceremony","category":"Events","image":"/school-media/gallery/student-recognition.webp","note":"Students wearing sashes pose together on the school stage","aspect":"normal"},
  {"id":"morning-assembly","title":"Morning assembly","category":"Student Life","image":"/school-media/gallery/morning-assembly.webp","note":"Students standing in rows during assembly in the school courtyard","aspect":"normal"},
  {"id":"tricolour-dance","title":"Tricolour dance performance","category":"Events","image":"/school-media/gallery/tricolour-dance.webp","note":"Students performing a dance on the school stage","aspect":"normal"},
  {"id":"cultural-costumes","title":"Cultural programme","category":"Events","image":"/school-media/gallery/cultural-costumes.webp","note":"Students in traditional costumes on stage","aspect":"normal"},
  {"id":"independence-day-march","title":"Independence Day march","category":"Events","image":"/school-media/gallery/independence-day-march.webp","note":"Students marching with Indian flags in their house colours","aspect":"normal"},
  {"id":"heritage-visit","title":"Heritage visit","category":"School Trips","image":"/school-media/gallery/heritage-visit.webp","note":"School group posing in front of a historic building","aspect":"normal"},
  {"id":"house-flag-bearers","title":"School house flag bearers","category":"Student Life","image":"/school-media/gallery/house-flag-bearers.webp","note":"Students holding coloured house flags at a school ceremony","aspect":"normal"},
  {"id":"student-activity-stalls","title":"Student activity stalls","category":"Student Life","image":"/school-media/gallery/student-activity-stalls.webp","note":"Students and visitors gathered around activity tables","aspect":"normal"},
  {"id":"rock-shelter-visit","title":"Rock shelter visit","category":"School Trips","image":"/school-media/gallery/rock-shelter-visit.webp","note":"School group gathered under a rock shelter","aspect":"normal"},
  { id: "school-spirit", title: "School spirit", category: "Student Life", image: "/school-media/student-life/school-spirit.webp", note: "Students waving and holding notebooks in the courtyard", aspect: "wide" },
  { id: "courtyard-portrait", title: "Courtyard portrait", category: "Student Life", image: "/school-media/student-life/courtyard-portrait.webp", note: "Students posing with two adults outside the classrooms", aspect: "normal" },
  { id: "friends-at-school", title: "Friends at school", category: "Student Life", image: "/school-media/student-life/friends-at-school.webp", note: "Classmates making heart and peace signs for a group photo", aspect: "normal" },
  { id: "classmates-with-books", title: "Classmates with books", category: "Student Life", image: "/school-media/student-life/classmates-with-books.webp", note: "Six students posing with textbooks and backpacks in the courtyard", aspect: "normal" },
  { id: "school-colours", title: "School colours", category: "Student Life", image: "/school-media/student-life/school-colours.webp", note: "Students lined up in red, blue, yellow and green school uniforms", aspect: "normal" },
  { id: "courtyard-group", title: "Courtyard group portrait", category: "Student Life", image: "/school-media/student-life/courtyard-group.webp", note: "Students posing together in two rows in the school courtyard", aspect: "normal" },
  { id: "between-classes", title: "Between classes", category: "Student Life", image: "/school-media/student-life/between-classes.webp", note: "Students sharing a light moment with classmates", aspect: "normal" },
  { id: "with-classmates", title: "With classmates", category: "Student Life", image: "/school-media/student-life/with-classmates.webp", note: "Students gathered with notebooks and backpacks", aspect: "normal" },
  { id: "across-the-courtyard", title: "Across the courtyard", category: "Student Life", image: "/school-media/student-life/across-the-courtyard.webp", note: "Students walking across the courtyard with their school bags", aspect: "normal" },
  { id: "outside-the-classrooms", title: "Outside the classrooms", category: "Student Life", image: "/school-media/student-life/outside-the-classrooms.webp", note: "Students lined up with books and school bags", aspect: "normal" },
  { id: "students-in-motion", title: "Students in motion", category: "Student Life", image: "/school-media/student-life/students-in-motion.webp", note: "Students posing in a line as a classmate jumps", aspect: "normal" },
  { id: "classroom", title: "Classroom learning", category: "Classroom", image: "/school-media/classroom.webp", note: "Students seated in a classroom at Unique School", aspect: "wide" },
  { id: "smart-board", title: "Digital smart board", category: "Classroom", image: "/school-media/smart-board.webp", note: "Smart board displaying a science lesson", aspect: "normal" },
  { id: "school-front", title: "School frontage", category: "Campus", image: "/school-media/campus/school-front.webp", note: "Unique Higher Secondary School frontage", aspect: "wide" },
  { id: "courtyard", title: "School courtyard", category: "Campus", image: "/school-media/campus/courtyard.webp", note: "School courtyard and classroom buildings", aspect: "wide" },
  { id: "science-lab", title: "Science laboratory", category: "Facilities", image: "/school-media/campus/science-lab.webp", note: "Science laboratory and glassware", aspect: "normal" },
  { id: "early-years-play", title: "Early years play area", category: "Facilities", image: "/school-media/campus/early-years-play.webp", note: "Early years play area with ride-on toys", aspect: "normal" },
  { id: "digital-lesson", title: "Digital classroom lesson", category: "Classroom", image: "/school-media/campus/digital-lesson.webp", note: "Teacher leading a lesson with a digital display", aspect: "normal" },
  { id: "classroom-murals", title: "Classroom murals", category: "Classroom", image: "/school-media/campus/classroom-murals.webp", note: "Classroom with hand-painted murals", aspect: "normal" },
  { id: "classroom-writing", title: "Classroom writing", category: "Classroom", image: "/school-media/campus/classroom-writing.webp", note: "Students working in their notebooks", aspect: "normal" },
  { id: "principal-office", title: "Principal at work", category: "Leadership", image: "/school-media/campus/principal-office.webp", note: "Principal at her office desk", aspect: "normal" },
  { id: "shaded-courtyard", title: "Shaded courtyard", category: "Campus", image: "/school-media/campus/shaded-courtyard.webp", note: "Shaded courtyard and classroom entrance", aspect: "normal" },
  { id: "outdoor-playground", title: "Outdoor playground", category: "Facilities", image: "/school-media/campus/outdoor-playground.webp", note: "Outdoor playground with slides and wall murals", aspect: "normal" },
  { id: "reception", title: "Reception area", category: "Campus", image: "/school-media/campus/reception.webp", note: "School reception area", aspect: "normal" },
  { id: "covered-walkway", title: "Covered walkway", category: "Campus", image: "/school-media/campus/covered-walkway.webp", note: "Covered walkway into the school courtyard", aspect: "normal" },
  { id: "campus-rules", title: "Campus rules", category: "Campus", image: "/school-media/campus/campus-rules.webp", note: "Campus rules and regulations board", aspect: "normal" },
  { id: "early-years-class", title: "Early years classroom", category: "Classroom", image: "/school-media/campus/early-years-class.webp", note: "Early years classroom with educational murals", aspect: "normal" },
  { id: "classroom-study", title: "Study time", category: "Classroom", image: "/school-media/campus/classroom-study.webp", note: "Students studying at their desks", aspect: "normal" },
  { id: "principal-portrait", title: "Principal’s portrait", category: "Leadership", image: "/school-media/campus/principal-portrait.webp", note: "Principal Mrs. Lalita Deshmukh", aspect: "normal" },
  { id: "classroom-written-work", title: "Written assignments", category: "Classroom", image: "/school-media/campus/classroom-written-work.webp", note: "Students working on written assignments", aspect: "normal" },
  { id: "classroom-desk-work", title: "Desk work", category: "Classroom", image: "/school-media/campus/classroom-desk-work.webp", note: "Students completing classroom work", aspect: "normal" },
  { id: "classroom-wide", title: "Classroom in session", category: "Classroom", image: "/school-media/campus/classroom-wide.webp", note: "Wide view of students working in class", aspect: "normal" },
  { id: "campus-group", title: "Group photo on campus", category: "Student Life", image: "/school-media/student-life/campus-group.webp", note: "Wide group photo with classrooms in the background", aspect: "normal" },
  { id: "courtyard-activity", title: "Courtyard activity", category: "Student Life", image: "/school-media/student-life/courtyard-activity.webp", note: "Students making a coordinated pose in the courtyard", aspect: "normal" },
  { id: "classroom-seated-work", title: "Classroom exercises", category: "Classroom", image: "/school-media/campus/classroom-seated-work.webp", note: "Students writing at shared desks", aspect: "normal" },
  { id: "courtyard-lineup", title: "Courtyard lineup", category: "Student Life", image: "/school-media/student-life/courtyard-lineup.webp", note: "Courtyard lineup at Unique School", aspect: "normal" },
  { id: "wide-courtyard-portrait", title: "Wide courtyard portrait", category: "Student Life", image: "/school-media/student-life/wide-courtyard-portrait.webp", note: "Wide courtyard portrait at Unique School", aspect: "normal" },
  { id: "campus-walk", title: "Campus walk", category: "Student Life", image: "/school-media/student-life/campus-walk.webp", note: "Campus walk at Unique School", aspect: "normal" },
  { id: "group-portrait-vertical", title: "Campus group portrait", category: "Student Life", image: "/school-media/student-life/group-portrait-vertical.webp", note: "Campus group portrait at Unique School", aspect: "tall" },
  { id: "courtyard-friends-portrait", title: "Friends in the courtyard", category: "Student Life", image: "/school-media/student-life/courtyard-friends-portrait.webp", note: "Friends in the courtyard at Unique School", aspect: "tall" },
  { id: "student-book-portrait", title: "Students with textbooks", category: "Student Life", image: "/school-media/student-life/student-book-portrait.webp", note: "Students with textbooks at Unique School", aspect: "normal" },
];
const featuredIds = ["morning-assembly", "group-dance", "outdoor-trip-moment", "house-flag-bearers", "heritage-visit", "classroom-writing", "science-lab", "school-front", "digital-lesson", "independence-day-march"];
const featuredPhotos = featuredIds.flatMap(id => photos.filter(photo => photo.id === id));
const galleryPhotos = [...featuredPhotos, ...photos.filter(photo => !featuredIds.includes(photo.id))];
const filters = ["All", "Student Life", "Classroom", "Campus", "Facilities", "Leadership", "Events", "School Trips", "Faculty"];
function GalleryPhoto({ id, alt, priority = false }: { id: string; alt: string; priority?: boolean }) {
  return <img src={id} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" />;
}
export default function GalleryExperience(){
 const [active,setActive]=useState("All");
 const [view,setView]=useState<number|null>(null);
 const [visibleCount,setVisibleCount]=useState(9);
 const [order,setOrder]=useState<"featured"|"a-z">("featured");
 const all=useMemo(()=>{const rows=galleryPhotos.filter(p=>active==="All"||p.category===active);return order==="a-z"?[...rows].sort((a,b)=>a.title.localeCompare(b.title)):rows},[active,order]);
 const displayed=all.slice(0,visibleCount);
 const selected=view===null?null:all[view]??null;
 const choose=useCallback((value:string)=>{setActive(value);setVisibleCount(9);setView(null)},[]);
 useEffect(()=>{if(view===null)return;const onKey=(e:KeyboardEvent)=>{if(e.key==="Escape")setView(null);if(e.key==="ArrowRight")setView(v=>v===null?null:(v+1)%all.length);if(e.key==="ArrowLeft")setView(v=>v===null?null:(v+all.length-1)%all.length)};document.addEventListener("keydown",onKey);return()=>document.removeEventListener("keydown",onKey)},[view,all.length]);
 return <main className="ug-gallery">
 <section className="ug-hero">
  <div className="ug-shell ug-hero-grid">
   <div>
    <span className="ug-label">UNIQUE SCHOOL · SADAR, BETUL</span>
    <h1>School <em>gallery.</em></h1>
    <p>Step inside our classrooms, explore the campus and see students in action.</p>
    <div className="ug-hero-buttons">
     <a href="#ug-gallery-content">Browse photos <i className="fa-solid fa-arrow-down" aria-hidden="true"/></a>
     <a href="#school-videos">Watch videos <i className="fa-solid fa-play" aria-hidden="true"/></a>
    </div>
   </div>
   <figure className="ug-cover">
    <img src="/school-media/gallery/stage-group.webp" alt="Unique School student performers on the decorated school stage" fetchPriority="high" />
    <figcaption>Student performers at Unique School</figcaption>
   </figure>
  </div>
 </section>
 <section className="ug-gallery-main" id="ug-gallery-content"><div className="ug-shell"><div className="ug-head"><div><span className="ug-kicker">EXPLORE OUR GALLERY</span><h2>School photos</h2></div><p>Choose a theme, browse the photos and open any image to explore it in detail.</p></div>
 <div className="ug-toolbar"><div className="ug-filter" role="group" aria-label="Photo categories">{filters.map(f=><button type="button" key={f} className={active===f?"selected":""} aria-pressed={active===f} onClick={()=>choose(f)}>{f}</button>)}</div><div className="ug-sort"><label htmlFor="ug-sort"><i className="fa-solid fa-arrow-down-wide-short" aria-hidden="true"/> Sort</label><select id="ug-sort" value={order} onChange={e=>setOrder(e.target.value as "featured"|"a-z")}><option value="featured">Featured</option><option value="a-z">Title A–Z</option></select></div></div>
 <div className="ug-count" aria-live="polite"><span><b>{all.length}</b> {active==="All"?"photos":active.toLowerCase()+" photos"}</span></div>
 <div className="ug-grid" key={active+"-"+order}>{displayed.map((p,i)=><button className={"ug-tile "+(active==="All"&&order==="featured"?p.aspect:"normal")} type="button" key={p.id} onClick={()=>setView(i)} aria-label={"View "+p.title+" full screen"}><GalleryPhoto id={p.image} alt={p.note}/><span className="ug-tile-top">{p.category}</span><span className="ug-tile-content"><span><strong>{p.title}</strong></span><i className="fa-solid fa-up-right-and-down-left-from-center" aria-hidden="true"/></span></button>)}</div>
 {visibleCount<all.length&&<div className="ug-load"><button type="button" onClick={()=>setVisibleCount(n=>n+6)}><i className="fa-solid fa-images" aria-hidden="true"/> Load more photos <i className="fa-solid fa-arrow-down" aria-hidden="true"/></button></div>}
 </div></section>
 <div className="ug-video-section"><SchoolVideoGallery /></div>
 <section className="ug-end"><div className="ug-shell"><p className="ug-kicker">COME SEE FOR YOURSELF</p><h2>Discover Unique <em>in person.</em></h2><p>Explore admissions, connect with the school or request a campus visit.</p><div><a href="/admission">Explore admissions <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a><a href="https://wa.me/919452003222?text=Hello%20Unique%20School%2C%20I%20would%20like%20to%20request%20a%20campus%20visit." rel="noopener noreferrer" target="_blank"><i className="fa-brands fa-whatsapp" aria-hidden="true"/> Request a visit</a></div></div></section>
 {selected&&<div className="ug-lightbox" role="dialog" aria-modal="true" aria-label="Gallery image preview" onClick={()=>setView(null)}><button className="ug-close" aria-label="Close image" type="button" onClick={()=>setView(null)}><i className="fa-solid fa-xmark" aria-hidden="true"/></button><button className="ug-prev" type="button" aria-label="Previous image" onClick={e=>{e.stopPropagation();setView(v=>v===null?null:(v+all.length-1)%all.length)}}><i className="fa-solid fa-chevron-left" aria-hidden="true"/></button><div className="ug-lightbox-body" onClick={e=>e.stopPropagation()}><GalleryPhoto id={selected.image} alt={selected.note} priority/><div><div><small>{selected.category.toUpperCase()} · {view!+1} / {all.length}</small><h3>{selected.title}</h3><p>{selected.note}</p></div><button type="button" onClick={()=>setView(null)}>Close <i className="fa-solid fa-xmark" aria-hidden="true"/></button></div></div><button className="ug-next" type="button" aria-label="Next image" onClick={e=>{e.stopPropagation();setView(v=>v===null?null:(v+1)%all.length)}}><i className="fa-solid fa-chevron-right" aria-hidden="true"/></button></div>}
 </main>
}