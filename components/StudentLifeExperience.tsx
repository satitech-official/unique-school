"use client";
import { SchoolVideo } from "./SchoolMedia";
import {useState} from "react";
const moments=[["Art & Expression","Creativity, imagination and opportunities to participate."],["Culture & Celebration","Shared moments and meaningful cultural experiences."],["Sports & Movement","Fitness, confidence and the spirit of teamwork."],["Learning Together","Friendship, collaboration and personal growth."]];
const momentPhotos=["/school-media/gallery/tricolour-dance.webp","/school-media/gallery/student-procession.webp","/school-media/student-life/students-in-motion.webp","/school-media/student-life/learning-together.webp"];
const schedule=[["01","Morning assembly"],["02","Classroom learning"],["03","Creative activities"],["04","Games & movement"],["05","Reflection & dispersal"]];
export default function StudentLifeExperience(){const [active,setActive]=useState(0);const stories=[["Discover","Every school day provides opportunities to learn, ask questions and discover interests."],["Belong","Friendships, teamwork and shared activities can build lasting confidence."],["Grow","Learning, creativity and responsibility help students develop as individuals."]];return <main className="unique-life">
<section className="ul-hero"><div className="ul-hero-photo"/><div className="ul-shell ul-hero-content"><p className="ul-kicker">UNIQUE SCHOOL / STUDENT LIFE</p><h1>Not just school.<br/><em>A world to explore.</em></h1><p>Beyond textbooks are friendships, creativity, movement and moments that help children grow.</p><div className="ul-actions"><a href="#ul-day">Explore the day <i className="fa-solid fa-arrow-down" aria-hidden="true"/></a><a href="/admission">Admission enquiry <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"/></a></div></div><span className="ul-hero-side">LEARN · CREATE · GROW</span></section>
<div className="ul-marquee" aria-label="Student life highlights"><div className="ul-marquee-track">{[0,1].map(k=>["CREATIVITY","FRIENDSHIP","CHARACTER","EXPRESSION","SPORTS","DISCOVERY"].map((s,i)=><span key={k+"-"+i}>{s} <b><i className="fa-solid fa-star" aria-hidden="true"/></b></span>))}</div></div>
<section className="ul-shell ul-intro"><div><p className="ul-kicker">WELCOME</p><h2>Every child. Every possibility.</h2></div><div><p>School life is shaped by learning together, discovering talents, sharing ideas and building confidence. Explore what makes a supportive student experience.</p><a href="/about">Meet Unique School <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a></div></section>
<section id="ul-day" className="ul-day"><div className="ul-shell"><p className="ul-kicker">SCHOOL DAY</p><h2>A day full of possibility.</h2><p className="ul-muted">Illustrative daily flow; actual school timetable is confirmed by administration.</p><div className="ul-steps">{schedule.map(s=><article key={s[0]}><b>{s[0]}</b><h3>{s[1]}</h3></article>)}</div></div></section>
<section className="ul-shell ul-moments"><div className="ul-heading"><div><p className="ul-kicker">LIFE BEYOND BOOKS</p><h2>Many ways to shine.</h2></div><p>Activities below represent opportunities to ask the school about, not a verified activity schedule.</p></div><div className="ul-moment-grid">{moments.map((m,i)=><article key={m[0]}><div className="ul-moment-photo"><img src={momentPhotos[i]} alt={m[0] === "Learning Together" ? "Unique School students with books in the school courtyard" : "Student life at Unique School"} loading="lazy"/></div><div className="ul-moment-copy"><span>0{i+1}</span><h3>{m[0]}</h3><p>{m[1]}</p></div></article>)}</div></section>
<section className="ul-spotlight"><div className="ul-shell ul-spotlight-grid"><div className="ul-spotlight-photo"><img src="/school-media/gallery/house-flag-bearers.webp" loading="lazy" alt="School house flag bearers at a student ceremony"/></div><div><p className="ul-kicker">CLUBS & LEADERSHIP</p><h2>Confidence grows through participation.</h2><p>Ask the school about available clubs, student leadership opportunities, cultural programmes and community activities.</p><p><strong>School houses</strong><br/>Red: Agni · Blue: Brahmosh · Yellow: Trishul · Green: Prathavi</p><a href="/contact">Enquire about activities <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a></div></div></section>
<section className="ul-shell ul-activity-showcase" id="student-activities" aria-labelledby="student-activities-title">
  <div className="ul-activity-heading">
    <h2 id="student-activities-title">Student activities</h2>
    <p>See students perform, play and present at Unique School.</p>
  </div>
  <div className="ul-activity-videos">
    <SchoolVideo id="cultural-presentation" />
    <SchoolVideo id="group-activity" />
    <SchoolVideo id="student-presentation" />
    <SchoolVideo id="campus-event" />
    <SchoolVideo id="exhibition-highlights" />
    <SchoolVideo id="courtyard-performance" />
    <SchoolVideo id="school-picnic" />
    <SchoolVideo id="house-march" />
    <SchoolVideo id="rangoli-display" />
    <SchoolVideo id="garba-celebration" />
    <SchoolVideo id="student-dance-reel" />
    <SchoolVideo id="student-art-display" />
  </div>
</section>
<section className="ul-shell ul-creativity"><p className="ul-kicker">MORE TO EXPLORE</p><h2>Expression matters.</h2><div className="ul-creative-grid">{[["Creative corner","Artwork, poetry and student projects."],["Educational visits","Exploring learning beyond classroom walls."],["Wellbeing","Positive habits, safety and emotional wellbeing."],["Events & achievements","Celebrating school-approved student milestones."]].map((m,i)=><article key={m[0]}><b>0{i+1}</b><h3>{m[0]}</h3><p>{m[1]}</p></article>)}</div></section>
<section className="ul-stories"><div className="ul-shell ul-story-grid"><div><p className="ul-kicker">THE STUDENT EXPERIENCE</p><h2>Little moments, lasting impact.</h2><div className="ul-story-tabs">{stories.map((x,i)=><button type="button" key={i} className={active===i?"active":""} onClick={()=>setActive(i)} aria-pressed={active===i}>{x[0]}</button>)}</div></div><article aria-live="polite"><h3>{stories[active][0]}</h3><p>{stories[active][1]}</p></article></div></section>
<section className="ul-shell ul-gallery"><h2>Student Life photos</h2><p><a href="/gallery#ug-gallery-content">Browse the school gallery</a> and choose Student Life.</p></section>
<section className="ul-shell ul-community"><article><p className="ul-kicker">SCHOOL EVENTS</p><h2>Celebrate every milestone.</h2><p>School-approved activities, celebrations and achievements can be published on the news and gallery pages.</p><a href="/events">Explore events <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a></article><article><p className="ul-kicker">FAMILY CONNECTION</p><h2>Growing together.</h2><p>Strong parent-school communication supports children at every stage.</p><a href="/contact">Contact the school <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a></article></section>
<section className="ul-end"><div className="ul-shell"><p className="ul-kicker">JOIN THE UNIQUE FAMILY</p><h2>Let their story begin.</h2><p>Talk to the school about admissions, visits and student activities.</p><div className="ul-actions"><a href="/admission">Explore admissions <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a><a href="https://wa.me/916267432843?text=Hello%20Unique%20School%2C%20I%20would%20like%20information%20about%20student%20life." target="_blank" rel="noopener noreferrer">WhatsApp enquiry <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"/></a></div></div></section>
</main>}
