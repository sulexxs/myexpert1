import type { CourseModule } from "./later-module-content";

const book = (text: string) => `https://wa.me/447442782852?text=${encodeURIComponent(text)}`;
const vickyVideo = "Teacher Vicky’s recorded lesson will be added here when the video is ready.";

export const moduleFive: CourseModule = {
  number: "5",
  title: "Practical Teaching and Career Readiness",
  week: "Weeks 7–8",
  summary: "Join live teaching practice, learn from Teacher Vicky, prepare for interviews, and understand how to find and book real teaching work.",
  lessons: [
    {
      key: "module-5-live-classes", title: "Some live classes: book practical teaching", time: "10–15 minutes to arrange; live class scheduled with the academy",
      intro: "This lesson explains how to arrange a live practical class with the academy. The booking conversation happens on WhatsApp; the actual class time is agreed directly with the academy.",
      sections: [
        { heading: "What to include in your booking request", paragraphs: ["Send your name, the words ‘Module 5 live practical class’, your time zone, and two or three suitable days and times. Mention whether you need help choosing a platform. Do not send passwords, one-time codes, banking details, or private learner information.", "Wait for the academy to confirm the date, time, meeting platform, and any preparation. A WhatsApp message is a request, not a confirmed booking. If you need to change the time, message as early as possible and agree a new slot."] },
        { heading: "Prepare for the live class", paragraphs: ["Review the platform walkthroughs in Module 4. Before joining, check your microphone, camera, internet, lighting, lesson materials, and backup connection. Join at the time agreed and follow the tutor’s directions. The goal is to practise clear explanations, learner participation, checking understanding, and supportive feedback."] },
      ],
      practice: [], resources: [{ label: "Book a live practical teaching class on WhatsApp", url: book("Hello MyExpert, I would like to book a Module 5 live practical teaching class. My name is ____. My time zone is ____. I am available on ____ or ____.") }],
    },
    {
      key: "module-5-first-day-vicky", title: "My first day as a teacher · Teacher Vicky", time: "Video lesson; duration will be shown when the video is added",
      intro: "Teacher Vicky shares practical lessons from her first day teaching. The video will be added later; this guide prepares you to watch for the decisions behind a confident start.",
      sections: [
        { heading: "Notice the preparation behind the first class", paragraphs: [vickyVideo, "As you watch, notice how a teacher prepares the room and materials, welcomes a learner, explains what will happen, and responds when something does not go as planned. A first class does not need to be perfect. It should be organised, respectful, and focused on a clear learner goal." ] },
        { heading: "Turn experience into a practical routine", paragraphs: ["Before class: confirm the time and link, open the materials, test sound, and prepare a backup. At the start: greet the learner, check that they can hear and see you, and explain the lesson goal. During class: give the learner frequent turns and respond to what they show you. At the end: recap learning and explain the agreed next step."] },
      ], practice: [],
    },
    {
      key: "module-5-live-practical-two", title: "Practical teaching 2: book a follow-up class", time: "10–15 minutes to arrange; live class scheduled with the academy",
      intro: "Book a second live practical class to apply feedback from the first session. Use the same WhatsApp contact and state that this is Practical Teaching 2.",
      sections: [
        { heading: "Bring one improvement into the next class", paragraphs: ["After the first practical, choose one specific point of feedback. It might be shorter instructions, more learner speaking time, a clearer model, better pacing, or a stronger check for understanding. Tell the tutor which point you are working on so the session has a clear focus.", "Send your name, time zone, and suitable availability. The academy must confirm the slot and platform before it is booked. Keep the improvement manageable: one deliberate change is easier to notice and review than changing everything at once."] },
      ], practice: [], resources: [{ label: "Book Practical Teaching 2 on WhatsApp", url: book("Hello MyExpert, I would like to book Module 5 Practical Teaching 2. My name is ____. My time zone is ____. One point I am working on is ____. I am available ____.") }],
    },
    {
      key: "module-5-first-interview-vicky", title: "My first interview · Teacher Vicky", time: "Video lesson; duration will be shown when the video is added",
      intro: "Teacher Vicky will share her experience of a first teaching interview. Use the guide to notice how she prepared, communicated, and learned from the experience.",
      sections: [
        { heading: "Watch for useful interview habits", paragraphs: [vickyVideo, "Listen for how Teacher Vicky introduced herself, connected her experience to the role, handled nerves, and responded when she did not know something. A strong interview answer is truthful and relevant. It does not require pretending to have experience you do not have." ] },
        { heading: "Prepare evidence and questions", paragraphs: ["Review your CV and prepare short examples of planning, supporting a learner, receiving feedback, and solving a problem. Confirm the interview time zone, link, device, and sound. Prepare questions about learner levels, schedule, training, lesson expectations, cancellation rules, and payment. Never share an OTP or account password with a recruiter."] },
      ], practice: [],
    },
    {
      key: "module-5-interview-demo-booking", title: "First interview demonstration: book through WhatsApp", time: "10–15 minutes to arrange; demo scheduled with the academy",
      intro: "Arrange your first interview-style teaching demonstration with the academy. The WhatsApp link starts the booking request; the academy confirms the date, time, and meeting details.",
      sections: [
        { heading: "What the interview demonstration is for", paragraphs: ["This is a chance to demonstrate how you would teach a short section, not just describe your teaching. Be ready to state a learner outcome, model a small step, invite learner participation, check understanding, and give useful feedback. Confirm the learner level, topic, duration, and platform when the academy replies.", "Ask for feedback after the demonstration. Note one strength, one next improvement, and the action you will take. Do not record or share another person without the required consent and academy process."] },
      ], practice: [], resources: [{ label: "Book your first interview demonstration on WhatsApp", url: book("Hello MyExpert, I would like to book my Module 5 first interview teaching demonstration. My name is ____. My time zone is ____. I am available ____.") }],
    },
    {
      key: "module-5-work-terms-and-booking", title: "Work terms, payment awareness, and booking classes", time: "20 minutes",
      intro: "Before accepting teaching work, understand the schedule, responsibilities, payment process, and cancellation terms. Learn how to book a class reliably and how to verify a real opportunity.",
      sections: [
        { heading: "Understand work terms and payment", paragraphs: ["Read the written agreement. Check whether the role is employment or contract work; teaching and preparation hours; time zone; cancellations and no-shows; trial lessons; observations; payment amount, currency, method, timing, deductions, and dispute process. Ask for unclear terms in writing before agreeing.", "Estimate the real value of a role by considering preparation time, unpaid meetings, cancellations, transfer fees, internet and equipment costs, and applicable tax responsibilities. A headline hourly rate may not be take-home pay. For tax or legal questions, consult a qualified professional who understands your circumstances.", "Verify the employer through independent official channels. Be cautious of guaranteed-job fees, urgent pressure, requests for OTPs or passwords, or unclear payment arrangements. Do not send account credentials to receive payment."] },
        { heading: "Book and manage a class professionally", paragraphs: ["Use the employer’s or platform’s approved booking process. Confirm learner level, objective, duration, time zone, platform, materials, and cancellation policy. Check the calendar invite and meeting link, prepare resources in advance, and keep a backup plan. If a conflict arises, notify the appropriate contact promptly and follow the agreed process.", "After teaching, record the class status and any approved follow-up. Keep learner information private and use only the communication and record-keeping methods authorised by the employer."] },
      ], practice: [],
    },
    {
      key: "module-5-real-job-vicky", title: "How to get a job in real life · Teacher Vicky", time: "Video lesson; duration will be shown when the video is added",
      intro: "Teacher Vicky will discuss real-world steps for finding and pursuing teaching work. The video will be added later. This lesson gives you a practical process to use alongside her advice.",
      sections: [
        { heading: "Build a repeatable job-search routine", paragraphs: [vickyVideo, "Choose roles that match your real availability, learner group, equipment, and experience. Find vacancies through the employer’s official careers page or a source you can verify. Tailor the correct CV and introduction video to each role, follow the requested application format, and track the date and next step.", "Prepare for each interview by reviewing the job description and your own application. Ask clear questions about expectations and terms. Hiring decisions belong to employers, so a course or application cannot guarantee a job. Keep improving your teaching evidence and apply consistently to suitable opportunities."] },
      ], practice: [],
    },
    {
      key: "module-5-optional-appointment", title: "Optional: book a 20-minute appointment", time: "20 minutes · optional",
      intro: "You may request an optional 20-minute appointment for a focused question about your Module 5 learning or next steps. Booking depends on academy availability and is not required to complete the module.",
      sections: [{ heading: "Make the appointment useful", paragraphs: ["When requesting a slot, state your name, time zone, two or three available times, and one or two questions you want to cover. The academy will confirm whether a slot is available. Bring relevant notes, but do not send passwords, OTPs, bank credentials, or confidential learner information.", "If you do not need an appointment, skip this lesson. It is optional and does not affect your course completion or assessment."] }],
      practice: [], resources: [{ label: "Request an optional 20-minute appointment on WhatsApp", url: book("Hello MyExpert, I would like to request an optional 20-minute Module 5 appointment. My name is ____. My time zone is ____. I am available ____ or ____; my question is ____.") }],
    },
  ],
};
