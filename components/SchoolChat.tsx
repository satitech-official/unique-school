"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { categories } from "../lib/school-faq";
import { translateSchoolText } from "./SchoolTranslator";

const answers = [
  { match: /\b(contact|phone|number|whatsapp|address|location|directions|kahan|pata)\b|संपर्क|पता|नंबर|कहाँ|व्हाट्सऐप/i, en: "Unique Higher Secondary School is near Kirad Mangal Bhawan, Sadar, Betul, Madhya Pradesh 460001. Call or WhatsApp +91 62674 32843.", hi: "यूनिक हायर सेकंडरी स्कूल किराड़ मंगल भवन के पास, सदर, बैतूल, मध्य प्रदेश 460001 में है। कॉल या व्हाट्सऐप करें +91 62674 32843।", href: "/contact" },
  { match: /\b(bus|transport|route|pickup|pankaj)\b|बस|परिवहन|पंकज/i, en: "Pankaj Parihar is the Transport Manager. Ask the school office to confirm bus routes, stops, seats, timings and charges.", hi: "पंकज परिहार परिवहन प्रबंधक हैं। बस मार्ग, स्टॉप, सीट, समय और शुल्क की पुष्टि विद्यालय कार्यालय से करें।", href: "/faculty#transport-staff" },
  { match: /\b(fee|fees|cost|scholarship|f(ee|i)s)\b|शुल्क|फीस|छात्रवृत्ति/i, en: "Contact the school office at +91 62674 32843 for the latest approved fees and available concessions.", hi: "वर्तमान शुल्क और उपलब्ध छूट की जानकारी के लिए विद्यालय कार्यालय से +91 62674 32843 पर संपर्क करें।", href: "/admission" },
  { match: /\b(documents?|certificate|papers)\b|दस्तावेज़|प्रमाणपत्र/i, en: "Depending on the class, the school may ask for age proof, recent photographs, previous reports and a transfer certificate. Confirm the checklist with admissions.", hi: "कक्षा के अनुसार आयु प्रमाण, हाल की तस्वीरें, पिछली अंकतालिका और स्थानांतरण प्रमाणपत्र की जरूरत हो सकती है। प्रवेश कार्यालय से सूची की पुष्टि करें।", href: "/admission" },
  { match: /\b(admissions?|apply|enrol|enroll|seat|eligibility|dakhila)\b|प्रवेश|दाखिला|आवेदन/i, en: "The school offers Nursery to Class 12. Use the admission enquiry form to send a message through WhatsApp. Confirm dates, eligibility and seat availability with the office.", hi: "विद्यालय में नर्सरी से कक्षा 12 तक पढ़ाई होती है। प्रवेश फ़ॉर्म से व्हाट्सऐप पर पूछताछ भेजें। तारीख, पात्रता और सीटों की पुष्टि विद्यालय कार्यालय से करें।", href: "/admission" },
  { match: /\b(board|medium|classes|class|nursery|academics|stream)\b|बोर्ड|माध्यम|कक्षा|नर्सरी/i, en: "Unique School follows the Madhya Pradesh State Board and teaches in English medium from Nursery through Class 12. The office can confirm class-specific subjects and streams.", hi: "यूनिक स्कूल मध्य प्रदेश राज्य बोर्ड का अनुसरण करता है। नर्सरी से कक्षा 12 तक पढ़ाई अंग्रेज़ी माध्यम में होती है। कक्षावार विषयों और संकायों की पुष्टि कार्यालय से करें।", href: "/academics" },
  { match: /\b(sports?|cricket|badminton|kho.?kho|khel)\b|खेल|क्रिकेट|बैडमिंटन|खो-खो/i, en: "The sports page lists Badminton, Cricket and Kho-Kho. Ask the office about practice schedules and participation.", hi: "विद्यालय में बैडमिंटन, क्रिकेट और खो-खो सूचीबद्ध हैं। अभ्यास का समय और भागीदारी की जानकारी कार्यालय से लें।", href: "/sports" },
  { match: /\b(principal|director|committee|samiti)\b|प्राचार्य|प्रधानाचार्य|निदेशक|समिति/i, en: "Mrs. Lalita Deshmukh is the Principal and Mr. Sanjay Balapure is the Director. The About page has the committee and the Principal’s welcome message.", hi: "श्रीमती ललिता देशमुख प्राचार्या हैं और श्री संजय बालापुरे निदेशक हैं। परिचय पृष्ठ पर समिति और प्राचार्या का स्वागत संदेश देखें।", href: "/about" },
  { match: /\b(teachers?|faculty|nishant|staff)\b|शिक्षक|कर्मचारी|निशांत/i, en: "The school lists 32 teachers. The Faculty page includes teacher profiles, including Nishant Dani (PGT Chemistry), and staff roles.", hi: "विद्यालय में 32 शिक्षक हैं। शिक्षक पृष्ठ पर निशांत दानी (पीजीटी रसायन विज्ञान) सहित शिक्षकों का परिचय और स्टाफ की भूमिकाएँ देखें।", href: "/faculty" },
  { match: /\b(photo|photos|gallery|videos?|reels?)\b|तस्वीर|गैलरी|वीडियो/i, en: "Visit the Gallery for school photographs and videos, organised by activity.", hi: "गतिविधि के अनुसार विद्यालय की तस्वीरें और वीडियो गैलरी में देखें।", href: "/gallery" },
  { match: /\b(visit|tour|appointment)\b|भ्रमण|मुलाकात/i, en: "You can request a campus visit through the Contact page. Confirm the appointment with the office before travelling.", hi: "संपर्क पृष्ठ से विद्यालय भ्रमण का अनुरोध करें। आने से पहले कार्यालय से समय की पुष्टि करें।", href: "/contact" },
  { match: /\b(facilities|lab|laboratory|classroom|playground|library)\b|सुविधा|प्रयोगशाला|खेल मैदान|पुस्तकालय/i, en: "The Facilities page shows classrooms, the science laboratory and playground. Contact the office for current access arrangements and other facilities.", hi: "सुविधाएँ पृष्ठ पर कक्षाएँ, विज्ञान प्रयोगशाला और खेल मैदान देखें। उपयोग की व्यवस्था और अन्य सुविधाओं के लिए कार्यालय से संपर्क करें।", href: "/facilities" },
  { match: /\b(house|houses|clubs|activities|culture)\b|सदन|गतिविधि|संस्कृति/i, en: "The four houses are Agni (red), Brahmosh (blue), Trishul (yellow) and Prathavi (green). Explore Student Life for activities and celebrations.", hi: "चार सदन हैं अग्नि (लाल), ब्रह्मोश (नीला), त्रिशूल (पीला) और पृथ्वी (हरा)। गतिविधियों और उत्सवों के लिए विद्यार्थी जीवन पृष्ठ देखें।", href: "/student-life" },
];

const commonWords = new Set("a an are be can do does for how i is it me my of on or school the to unique what when where which who will with you your please tell about and".split(" "));
const words = (text: string) => text.toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu)?.filter(word => !commonWords.has(word)) ?? [];

export function schoolReply(question: string, hindi: boolean) {
  const matches = answers.filter(answer => answer.match.test(question)).slice(0, 3);
  if (matches.length) return { text: matches.map(answer => hindi ? answer.hi : answer.en).join("\n\n"), hrefs: [...new Set(matches.map(answer => answer.href))] };

  const query = new Set(words(question));
  let best = { score: 0, text: "" };
  for (const category of categories) {
    for (const [prompt, answer] of category.items) {
      const searchable = new Set(words(prompt + " " + translateSchoolText(prompt)));
      const score = [...query].filter(word => searchable.has(word)).length;
      if (score > best.score) best = { score, text: hindi ? translateSchoolText(answer) : answer };
    }
  }
  if (best.score >= 2) return { text: best.text, hrefs: ["/faq"] };
  return {
    text: hindi
      ? "इस सवाल का पुष्ट उत्तर मेरे पास नहीं है। विद्यालय कार्यालय से +91 62674 32843 पर कॉल या व्हाट्सऐप करें।"
      : "I don’t have a confirmed answer to that question. Call or WhatsApp the school office at +91 62674 32843.",
    hrefs: ["/contact"],
  };
}

type Message = { question: string; text: string; hrefs: string[] };

export default function SchoolChat({ hindi }: { hindi: boolean }) {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const launcher = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const title = hindi ? "विद्यालय सहायता" : "School help";
  const prompts = hindi ? ["प्रवेश", "फीस", "बस", "खेल"] : ["Admissions", "Fees", "Transport", "Sports"];

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, open]);

  function close() {
    setOpen(false);
    launcher.current?.focus();
  }

  function send(value: string) {
    const cleaned = value.trim().slice(0, 300);
    if (!cleaned) return;
    const reply = schoolReply(cleaned, hindi || /[\u0900-\u097f]/.test(cleaned));
    setMessages(previous => [...previous.slice(-19), { question: cleaned, ...reply }]);
    setQuestion("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send(question);
  }

  return (
    <div className="school-chat" data-no-translate onKeyDown={event => {
      if (open && event.key === "Escape") close();
    }}>
      <button ref={launcher} type="button" className="school-chat-launch" onClick={() => open ? close() : setOpen(true)} aria-expanded={open} aria-controls="school-chat-panel">
        <i className="fa-solid fa-comments" aria-hidden="true" /> {title}
      </button>
      {open && (
        <section id="school-chat-panel" className="school-chat-panel" aria-labelledby="school-chat-title">
          <header><h2 id="school-chat-title">{title}</h2><button type="button" onClick={close} aria-label={hindi ? "चैट बंद करें" : "Close chat"}>×</button></header>
          <div className="school-chat-log" ref={log} role="log" aria-live="polite" aria-label={title}>
            <p>{hindi ? "प्रवेश, फीस, बस, कक्षाओं या खेल के बारे में पूछें।" : "Ask about admissions, fees, transport, classes or sports."}</p>
            {messages.map((message, index) => (
              <div key={index} className="school-chat-message">
                <p className="school-chat-question">{message.question}</p>
                <div className="school-chat-reply">
                  <p>{message.text}</p>
                  {message.hrefs.map(href => <a key={href} href={href}>{hindi ? "जानकारी देखें" : "View details"}</a>)}
                </div>
              </div>
            ))}
          </div>
          <div className="school-chat-prompts">{prompts.map(prompt => <button key={prompt} type="button" onClick={() => send(prompt)}>{prompt}</button>)}</div>
          <form onSubmit={submit}>
            <input ref={input} value={question} onChange={event => setQuestion(event.target.value)} maxLength={300} aria-label={hindi ? "आपका सवाल" : "Your question"} placeholder={hindi ? "अपना सवाल लिखें" : "Type your question"} />
            <button type="submit" disabled={!question.trim()}>{hindi ? "भेजें" : "Send"}</button>
          </form>
        </section>
      )}
    </div>
  );
}
