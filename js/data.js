 const CATEGORIES = [
  { id:'exams', name:'Exams', sub:'TIMETABLES & SEATING', color:'var(--primary-container)',
    icon:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 3v4h6V3M9 12h6M9 16h4"/></svg>`,
    watermark:`<svg viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="3" width="16" height="18" rx="2"/></svg>` },
  { id:'results', name:'Results', sub:'ACADEMIC PERFORMANCE', color:'var(--secondary)',
    icon:`<svg width="22" height="22" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="1"><polygon points="12 2 15 9 22 9.5 17 14.5 18.5 22 12 18 5.5 22 7 14.5 2 9.5 9 9"/></svg>`,
    watermark:`<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15 9 22 9.5 17 14.5 18.5 22 12 18 5.5 22 7 14.5 2 9.5 9 9"/></svg>` },
  { id:'admission', name:'Admission', sub:'FRESHMEN & TRANSFERS', color:'#2d6197',
    icon:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/></svg>`,
    watermark:`<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="7" r="4"/></svg>` },
  { id:'union', name:'Student Union', sub:'UNION & SOCIALS', color:'var(--secondary)',
    icon:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    watermark:`<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="7" r="4"/></svg>` },
  { id:'seminars', name:'Seminars', sub:'WORKSHOPS & TALKS', color:'#111827',
    icon:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><rect x="3" y="4" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M15 8h3M15 12h3M5 20h14"/></svg>`,
    watermark:`<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="4" width="18" height="14" rx="2"/></svg>` },
  { id:'general', name:'General', sub:'MISCELLANEOUS UPDATES', color:'var(--outline)',
    icon:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    watermark:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/></svg>` },
];

let NOTICES = [
  {
    id:1, category:'exams', tag:'EXAM SCHEDULE', tagClass:'tag-exam-schedule',
    title:'2023/2024 Second Semester Timetable Out', hero:true,
    excerpt:'The official examination schedule for the current semester has been approved by the department and is now available on the student portal for review.',
    date:'Oct 24, 2023', image:'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop',
    published:'Oct 24, 2023', starts:'Nov 15, 2023', location:'Lab 4 & Seminar Room',
    body:[
      'The Department of Computer Science is pleased to announce the official schedule for the 2023/2024 Final Year Project (FYP) Defenses. This final assessment is a critical milestone for all graduating students to demonstrate their technical proficiency, research capabilities, and software engineering skills developed over the course of their studies.',
      'Each student will be allocated a total of 25 minutes: 15 minutes for the presentation and demonstration, followed by 10 minutes of Q&A with the internal and external examiners. Groups will be assessed both on individual contribution and collective software architectural integrity.',
      'Please find the detailed time slots and panel assignments in the attached PDF document below. Any conflicts or urgent rescheduling requests must be submitted to the Project Coordinator, Dr. Ibrahim, by the end of this week.'
    ],
    instructions:['Students must arrive 30 minutes before their scheduled time slot.','Presentation slides must be submitted via the department portal 24 hours prior.','Ensure all hardware prototypes or live demonstrations are fully tested and functional.','Formal academic attire is strictly required for all presenters.'],
    attachments:[{name:'Exam_Timetable_Full.pdf', size:'2.4 MB', type:'pdf'},{name:'Seating_Guidelines.docx', size:'156 KB', type:'doc'}],
    author:{name:'Dr. Silas Okon', role:'Department Secretary', img:'https://i.pravatar.cc/80?img=12'}
  },
  {
    id:2, category:'exams', tag:'EXAM SCHEDULE', tagClass:'tag-exam-schedule',
    title:'Seat Allocation for COM 212',
    excerpt:'The seat numbers and venue allocations for the COM 212 Computer Architecture exam have been posted on the main portal.',
    date:'Oct 24, 2023', image:'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop',
    published:'Oct 24, 2023', starts:'Oct 30, 2023', location:'Hall A & Hall B',
    body:['Seat numbers for the COM 212 — Computer Architecture examination have now been published. Students are to confirm their assigned seat and venue via the student portal ahead of the exam date.','Any discrepancy in assigned seating should be reported to the exams office within 48 hours of this notice.'],
    instructions:['Arrive at least 20 minutes before the exam begins.','Bring your student ID and exam card.','Phones must be switched off and submitted at the venue entrance.'],
    attachments:[{name:'COM212_Seat_List.pdf', size:'640 KB', type:'pdf'}],
    author:{name:'Mrs. Grace Adoyi', role:'Exams Officer', img:'https://i.pravatar.cc/80?img=32'}
  },
  {
    id:3, category:'general', tag:'GENERAL', tagClass:'tag-general',
    title:'Departmental Dues Payment',
    excerpt:'All students are advised to clear their departmental dues before the deadline to avoid late registration penalties.',
    date:'Oct 22, 2023', image:'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800&auto=format&fit=crop',
    published:'Oct 22, 2023', starts:'—', location:'Bursary / Portal',
    body:['All ND and HND students are reminded to clear outstanding departmental dues before the stipulated deadline. Failure to do so may result in a late registration penalty or a hold on your semester result.','Payments can be made through the student portal or directly at the bursary with your matriculation number.'],
    instructions:['Deadline for payment is the last Friday of this month.','Keep your payment receipt for verification.','Contact the class rep for any discrepancies in the dues list.'],
    attachments:[{name:'Dues_Breakdown.pdf', size:'220 KB', type:'pdf'}],
    author:{name:'Mr. Yusuf Ahmed', role:'Departmental Bursar', img:'https://i.pravatar.cc/80?img=15'}
  },
  {
    id:4, category:'seminars', tag:'EVENT', tagClass:'tag-event',
    title:'Workshop: Intro to AI', hero:true,
    excerpt:'Join the Google Developer Student Club for a hands-on workshop on Artificial Intelligence and Machine Learning basics.',
    date:'Oct 20, 2023', image:'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800&auto=format&fit=crop',
    published:'Oct 20, 2023', starts:'Oct 12, 2023 · 10:00 AM', location:'Hall A (Innovation Hub)',
    body:['The Google Developer Student Club (GDSC) invites all interested CS students to a hands-on workshop covering the fundamentals of Artificial Intelligence and Machine Learning.','Laptops are required. Basic Python knowledge is recommended but not compulsory. Refreshments will be provided.'],
    instructions:['Bring a fully charged laptop.','Registration closes 24 hours before the event.','Certificates of participation will be issued.'],
    attachments:[{name:'Workshop_Agenda.pdf', size:'310 KB', type:'pdf'}],
    author:{name:'GDSC Idah Lead', role:'Student Union', img:'https://i.pravatar.cc/80?img=5'}
  },
  {
    id:5, category:'general', tag:'URGENT', tagClass:'tag-urgent',
    title:'IT Placement Documentation',
    excerpt:'ND2 students proceeding for IT must submit their acceptance letters to the SIWES unit by Friday.',
    date:'Oct 18, 2023', image:'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?q=80&w=800&auto=format&fit=crop',
    published:'Oct 18, 2023', starts:'Deadline: Oct 27, 2023', location:'SIWES Unit Office',
    body:['All ND2 students proceeding on Industrial Training (IT/SIWES) are required to submit their signed acceptance letters and placement forms to the SIWES coordinating unit no later than Friday this week.','Students without valid placement documentation risk delays in the release of their IT logbooks.'],
    instructions:['Submit original and one photocopy of the acceptance letter.','Include a valid means of identification.','Late submissions will not be accepted without prior approval.'],
    attachments:[{name:'SIWES_Form.docx', size:'98 KB', type:'doc'}],
    author:{name:'Engr. Peter Alih', role:'SIWES Coordinator', img:'https://i.pravatar.cc/80?img=8'}
  },
  {
    id:6, category:'general', tag:'HOLIDAY', tagClass:'tag-holiday',
    title:'Public Holiday Announcement',
    excerpt:'The polytechnic will be closed on Monday in observance of the National Youth Day. All academic activities are postponed.',
    date:'Oct 15, 2023', image:'https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?q=80&w=800&auto=format&fit=crop',
    published:'Oct 15, 2023', starts:'Oct 16, 2023', location:'Campus-wide',
    body:['In observance of the National Youth Day public holiday, the Federal Polytechnic Idah will remain closed on Monday. All lectures, practicals, and departmental activities are postponed to the following day.','Normal academic activities will resume on Tuesday as scheduled.'],
    instructions:['Hostel access remains available to resident students.','The library will operate on reduced hours.'],
    attachments:[],
    author:{name:'Registrar\'s Office', role:'Polytechnic Administration', img:'https://i.pravatar.cc/80?img=20'}
  },
  {
    id:7, category:'results', tag:'ACADEMIC', tagClass:'tag-academic',
    title:'Project Submission Deadline',
    excerpt:'Final year students are reminded that the first draft of their projects must be submitted to supervisors for review.',
    date:'Oct 12, 2023', image:'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop',
    published:'Oct 12, 2023', starts:'Deadline: Oct 19, 2023', location:'Supervisor Offices',
    body:['All HND2 students are reminded that the first draft chapters of their final year projects are due for submission to assigned supervisors this week.','Supervisors will provide feedback within five working days. Students who fail to submit on time may face delays in their defense scheduling.'],
    instructions:['Submit both a printed and digital copy (PDF).','Include your supervisor\'s comments log from prior meetings.','Plagiarism checks will be conducted on all submissions.'],
    attachments:[{name:'Project_Draft_Checklist.pdf', size:'180 KB', type:'pdf'}],
    author:{name:'Dr. Silas Okon', role:'Department Secretary', img:'https://i.pravatar.cc/80?img=12'}
  },
  {
    id:8, category:'admission', tag:'GENERAL', tagClass:'tag-general',
    title:'Freshmen Orientation Week Schedule',
    excerpt:'Newly admitted ND1 students should note the full schedule of activities for the upcoming orientation week.',
    date:'Oct 9, 2023', image:'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop',
    published:'Oct 9, 2023', starts:'Oct 23, 2023', location:'Main Auditorium',
    body:['The Department of Computer Science welcomes all newly admitted ND1 students and invites them to the mandatory orientation week designed to introduce departmental policies, facilities, and academic expectations.','Attendance is compulsory for all new students and will be used to confirm registration status.'],
    instructions:['Come along with your admission letter and O\'level results.','Dress code: casual but decent.','Sessions run from 9:00 AM to 3:00 PM daily.'],
    attachments:[{name:'Orientation_Schedule.pdf', size:'275 KB', type:'pdf'}],
    author:{name:'Mrs. Grace Adoyi', role:'Admissions Officer', img:'https://i.pravatar.cc/80?img=32'}
  },
];

let EVENTS = [
  { day:4, month:9, year:2023, category:'general', tag:'GENERAL', tagClass:'tag-general', title:'Faculty Board Meeting', time:'01:00 PM - 03:00 PM', location:'Board Room' },
  { day:12, month:9, year:2023, category:'seminars', tag:'EVENTS', tagClass:'tag-events', title:'Tech Seminar', time:'10:00 AM - 12:00 PM', location:'Hall A (Innovation Hub)' },
  { day:18, month:9, year:2023, category:'exams', tag:'EXAMS', tagClass:'tag-exam-schedule', title:'Matriculation Ceremony', time:'09:00 AM - 02:00 PM', location:'Polytechnic Auditorium' },
  { day:24, month:9, year:2023, category:'general', tag:'GENERAL', tagClass:'tag-general', title:'Departmental Meeting', time:'02:00 PM - 04:00 PM', location:'Meeting Room B3' },
];

let nextId = 9;
let nextEventId = 5;