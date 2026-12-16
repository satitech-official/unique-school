"use client";
import { schoolMotto, schoolNameHindi } from "../lib/school-profile";
import { useEffect,useState } from "react";
import { SiteChrome } from "../components/SiteChrome";

const pics = ["campus/classroom-seated-work", "gallery/student-activity-stalls", "student-life/courtyard-lineup", "campus/science-lab"];

export default function Home() {
  const [loader, setLoader] = useState(true);

  useEffect(() => {
    const visitKey = "unique-school-intro-seen";
    let seen = false;
    try {
      seen = localStorage.getItem(visitKey) === "1";
    } catch {
      // The intro can still finish when browser storage is unavailable.
    }
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reducedMotion || seen ? 450 : 2800;
    const timer = window.setTimeout(() => {
      setLoader(false);
      try {
        localStorage.setItem(visitKey, "1");
      } catch {
        // Storage is optional.
      }
    }, duration);

    return () => window.clearTimeout(timer);
  }, []);

  return <SiteChrome active="Home">{loader && (
    <div className="knowledge-loader school-intro-loader" role="status">
      <div className="school-intro-crest">
        <img className="unique-loader-logo" src="/unique-school-logo.webp" alt="" width={216} height={216} fetchPriority="high" />
      </div>
      <div className="school-intro-title">
        <strong>Unique</strong>
        <span>Higher Secondary School</span>
      </div>
      <p className="school-intro-location">Sadar, Betul</p>
      <div className="school-intro-rule" aria-hidden="true" />
      <span className="school-intro-status">Opening the school website</span>
    </div>
  )}<section className="video-hero"><img className="school-hero-image" src="/school-media/campus/school-front.webp" alt="Front entrance of Unique Higher Secondary School in Sadar, Betul" fetchPriority="high"/><div className="video-overlay"/><div className="saraswati-watermark" aria-hidden="true"><span>ॐ</span><i/></div><div className="home-hero-copy"><p>WELCOME TO SADAR, BETUL</p><h1>Unique Higher Secondary School</h1><p>Sadar, Betul, Madhya Pradesh<br/><span lang="hi">{schoolNameHindi}</span><br/>M.P. State Board · English Medium · Nursery to Class 12</p><div><a className="gold-button" href="/admission">Apply for admission <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a><a className="glass-button" href="/about">Explore our school</a></div></div><a className="scroll-cue" href="#welcome">DISCOVER <span><i className="fa-solid fa-arrow-down" aria-hidden="true"/></span></a></section>
<section className="prestige-strip"><span>ENGLISH MEDIUM</span><i>◆</i><span>SADAR · BETUL</span><i>◆</i><span>NURSERY TO CLASS 12</span><i>◆</i><span>M.P. STATE BOARD</span></section>
<main><section className="home-welcome school-intro-modern" id="welcome"><div className="intro-photo-frame"><img src="/school-media/campus/classroom-study.webp" alt="Students in a classroom at Unique School" loading="lazy"/><div className="intro-photo-caption"><span>LEARN • GROW • ACHIEVE</span><strong>Unique School</strong></div></div><div className="intro-story"><p className="section-label">WELCOME TO UNIQUE HIGHER SECONDARY SCHOOL</p><h2>{schoolMotto}</h2><p className="intro-summary">A caring learning environment where students build knowledge, confidence and character for the future.</p><div className="intro-details"><span>English Medium</span><span>Higher Secondary Education</span><span>Sadar, Betul</span></div><div className="home-links"><a href="/about">Discover our school <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a><a href="/academics">Explore academics <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a></div></div></section>
<section className="philosophy"><div className="symbol-panel school-photo" style={{backgroundImage:"linear-gradient(135deg,rgba(2,25,45,.24),rgba(2,25,45,.45)),url(/school-media/campus/digital-lesson.webp)",backgroundPosition:"center 36%"}} role="img" aria-label="Teacher using a digital screen in a Unique School classroom"><span>Smart classrooms</span></div><div><p className="section-label">HOW WE TEACH</p><h2>Smart boards.<br/>Hands-on learning.</h2><p>Experienced teachers use digital smart boards and hands-on activities to make lessons interactive. Students learn in clean, comfortable and well-equipped classrooms.</p><div className="value-list">{[['01','Curiosity'],['02','Character'],['03','Confidence'],['04','Compassion']].map(x=><div key={x[0]}><b>{x[0]}</b><span>{x[1]}</span></div>)}</div></div></section>
<section className="programme"><div className="section-heading"><div><p className="section-label">THE UNIQUE EXPERIENCE</p><h2>Every day, a chance<br/>to become more.</h2></div><p>Learning and co-curricular opportunities help children grow academically and personally.</p></div><div className="programme-grid">{[['Academics','Strong concepts, thoughtful assessment and support for every stage.','/academics'],['Student life','Art, music, clubs, celebrations, leadership and wellbeing.','/student-life'],['Sports','Movement, teamwork, fitness and the joy of participation.','/sports'],['Facilities','Safe, welcoming spaces designed around young learners.','/facilities']].map((x,i)=><a href={x[2]} key={x[0]}><span>0{i+1}</span><div className="abstract-photo" role="img" aria-label={`${x[0]} at Unique School`} style={{backgroundImage:`linear-gradient(0deg,rgba(2,14,30,.23),transparent),url(/school-media/${pics[i]}.webp)`,backgroundSize:"cover",backgroundPosition:"center"}}/><h3>{x[0]}</h3><p>{x[1]}</p><b>Explore <i className="fa-solid fa-arrow-right" aria-hidden="true"/></b></a>)}</div></section>
<section className="admission-feature"><div><p className="section-label">ADMISSION ENQUIRIES</p><h2>Your child’s journey<br/>can begin here.</h2><p>Unique School teaches Nursery to Class 12. Ask the school office which classes are accepting applications, what documents you need and when you can visit.</p><div><a className="gold-button" href="/admission">Start an enquiry <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a><a className="glass-button" href="https://wa.me/916267432843?text=Hello%20Unique%20Higher%20Secondary%20Public%20School%2C%20I%20would%20like%20to%20know%20more%20about%20admissions." target="_blank" rel="noreferrer">WhatsApp admissions</a></div></div><div className="admission-seal"><span className="unique-admission-name">UNIQUE HIGHER SECONDARY SCHOOL</span><b>ADMISSIONS</b><i>Nursery to Class 12</i></div></section>
<section className="public-dashboard"><div><p className="section-label">SCHOOL AT A GLANCE</p><h2>Clear information.<br/>Confident decisions.</h2></div><div className="dashboard-cards">{[['M.P. State Board','School board'],['Nursery–12','Classes'],['Betul','Location'],['English','Teaching medium'],['916','Enrolled students'],['32','Teachers']].map(x=><div key={x[1]}><strong>{x[0]}</strong><span>{x[1]}</span></div>)}</div></section>
<section className="map-section"><div><p className="section-label">FIND US IN SADAR BETUL</p><h2>Come and meet us.</h2><p>Near Kirad Mangal Bhawan, Sadar, Betul, District Betul, Madhya Pradesh 460001, India</p><div><a href="https://www.google.com/maps/dir/?api=1&destination=Unique+School+Near+Kirad+Mangal+Bhawan+Sadar+Betul" target="_blank" rel="noreferrer">Get directions <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a><a href="tel:+916267432843">Call the school <i className="fa-solid fa-arrow-right" aria-hidden="true"/></a></div></div><iframe title="Map showing Unique Higher Secondary School in Sadar Betul" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Unique%20School%20Sadar%20Betul%20Near%20Kirad%20Mangal%20Bhawan&output=embed"/></section></main></SiteChrome>}
