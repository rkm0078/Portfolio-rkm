// Edit the text, links, and lists in this file to update the portfolio.
export const profile = {
  "name": "Rishabh Mishra",
  "role": "Software Developer",
  "location": "Baikunthpur, Chhattisgarh, India",
  "email": "rishabhm0078@gmail.com",
  "phone": "+91 78038 94644",
  "github": "https://github.com/rkm0078",
  "linkedin": "https://www.linkedin.com/in/rishabh-mishra-cse/",
  "intro": "I build Java backends, Android apps, and thoughtful little experiments with AI. Curious about how things work. Particular about making them useful.",
  "about": "I’m a Computer Science graduate based in Baikunthpur, Chhattisgarh. My work connects Java and Spring Boot services, relational databases, and Android interfaces. Through internships and personal projects, I’ve worked on REST APIs, workflow automation, real-time messaging, and LLM integrations.",
  "education": "B.Tech, Computer Science & Engineering · Takshshila Institute of Engineering and Technology · 2022–2026",
  "skills": [
    "Java",
    "Spring Boot",
    "REST APIs",
    "SQL",
    "MySQL",
    "PostgreSQL",
    "Python",
    "Android",
    "Firebase",
    "Git"
  ]
};

export const projects = [
  {
    "id": "library",
    "number": "01",
    "title": "A little order.\nA lot of books.",
    "name": "Library Management System",
    "category": "JAVA / DATABASES",
    "description": "A home for books, borrowers, and the records that connect them. A Java and MySQL project for the everyday work of a library.",
    "stack": [
      "Java",
      "MySQL",
      "HTML",
      "CSS"
    ],
    "type": "library",
    "details": [
      "Create, search, update, and delete book records.",
      "Track book issue and return activity through relational records.",
      "Keep the interface focused on the actions a library needs."
    ],
    "note": "Interface illustration · project details from my résumé"
  },
  {
    "id": "halochat",
    "number": "02",
    "title": "Less distance.\nMore conversation.",
    "name": "HaloChat",
    "category": "ANDROID / REAL-TIME",
    "description": "An Android messaging application connecting Firebase real-time sync with Room storage on the device.",
    "stack": [
      "Java",
      "Firebase",
      "Room",
      "XML"
    ],
    "type": "chat",
    "details": [
      "Firebase Authentication, email verification, and user profiles.",
      "Friend management and real-time messaging.",
      "Firebase Realtime Database for cloud sync; Room for local message caching."
    ],
    "note": "Interface illustration · project details from my résumé"
  },
  {
    "id": "yenrix",
    "number": "03",
    "title": "One more thing\non the workbench.",
    "name": "YENRIX",
    "category": "ANDROID / IN PROGRESS",
    "description": "An Android streaming prototype exploring configurable stream settings, with preferences saved using Room.",
    "stack": [
      "Java",
      "XML",
      "Room"
    ],
    "type": "stream",
    "details": [
      "A prototype in progress, not a finished streaming service.",
      "Configurable destination, orientation, resolution, frame rate, bitrate, audio, and low-end device mode.",
      "Stream preferences persisted locally using Room Database."
    ],
    "note": "In progress · interface illustration"
  }
];

export const experience = [
  {
    "company": "Nullclass",
    "role": "Software Developer Intern",
    "date": "Mar — Sep 2025",
    "detail": "Spring Boot services, REST APIs, deadline reminders, and automated PDF certificate workflows."
  },
  {
    "company": "Oasis Infobyte",
    "role": "Java Development Intern",
    "date": "Aug — Sep 2024",
    "detail": "Core Java applications with input validation, collections, and exception handling."
  },
  {
    "company": "Feynn Labs",
    "role": "Data Science Intern",
    "date": "Apr — Jun 2024",
    "detail": "Python data workflows, LLM API integration, and market segmentation using K-Means and PCA."
  }
];

export const notes = [
  {
    "id": "api-contract",
    "number": "01",
    "category": "BACKEND",
    "title": "An API is a promise.",
    "excerpt": "Thinking beyond the happy path, one response at a time.",
    "reading": "2 MIN",
    "paragraphs": [
      "An endpoint is a small agreement between two pieces of software. Its URL, input, response, and error behavior all become part of that agreement. Naming the route is only the start.",
      "For a book-issue endpoint, useful questions come before implementation: Does the book exist? Is it available? Is the borrower valid? What happens when two requests arrive together? Those questions help define the contract before the controller grows.",
      "Validate inputs at the boundary, use status codes consistently, and keep internal exception details out of responses. A predictable error is more useful to a client than a successful-looking response with unclear meaning.",
      "The practical takeaway: write down a normal request, an expected response, and the important failure cases. That small habit makes an API easier to implement, test, and use."
    ]
  },
  {
    "id": "background-jobs",
    "number": "02",
    "category": "JAVA",
    "title": "Not everything needs to happen now.",
    "excerpt": "A short note on reminders, scheduled work, and retries.",
    "reading": "2 MIN",
    "paragraphs": [
      "Some work belongs in a user request. Other work, such as checking approaching deadlines, belongs on a schedule. Separating the two can keep the interface responsive and the workflow easier to reason about.",
      "A scheduled job needs more than a timer. It needs a clear rule for selecting records, an explicit time zone, and a way to avoid repeating a side effect when the same task runs again.",
      "For a reminder workflow, record which reminder was sent and when. If an email provider fails, distinguish a retryable failure from a permanent one, and make the retry safe. In a multi-instance application, coordinate the job so every instance does not send the same reminder.",
      "Start with the simplest scheduler that fits the workload. Add queues and coordination when the reliability requirements justify them. The goal is a dependable workflow, not a complicated diagram."
    ]
  },
  {
    "id": "local-cache",
    "number": "03",
    "category": "ANDROID",
    "title": "A cache is not the whole story.",
    "excerpt": "Why local data and cloud data need different responsibilities.",
    "reading": "2 MIN",
    "paragraphs": [
      "A messaging interface feels better when it can show something immediately. Local storage can provide recent messages while the application checks for newer data from the network.",
      "The important distinction is responsibility. A local cache can help the interface load quickly, but it does not automatically solve synchronization. Messages still need stable identifiers, ordering rules, and a clear policy for changes.",
      "Pending sends should look different from confirmed messages. Network errors should be visible without erasing what the user already typed. Reconnecting should reconcile state rather than duplicate everything.",
      "Room and a real-time backend can serve complementary roles: one keeps useful data on the device, while the other coordinates shared updates. Designing that boundary is as important as choosing the libraries."
    ]
  }
];

// Both the page and the guide read the facts above.
export function portfolioFacts() {
  const projectFacts = projects.map(({ name, description, stack, details }) =>
    ({ name, description, stack, details }));
  const noteFacts = notes.map(note => ({ title: note.title, status: 'draft' }));
  return JSON.stringify({ profile, experience, projects: projectFacts, notes: noteFacts });
}
