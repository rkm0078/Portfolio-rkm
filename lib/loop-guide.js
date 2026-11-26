import { profile, projects, experience } from './content.js';
export function guideAnswer(question) {
    const q = question.toLowerCase();
    if (/resume|résumé|cv/.test(q))
        return 'You can peek at Rishabh’s actual résumé using the “View résumé” button, or download the PDF from the résumé section. It includes his internships, projects, skills, and education.';
    if (/contact|email|hire|reach|connect/.test(q))
        return `You can reach Rishabh at ${profile.email} or phone ${profile.phone}. His GitHub is ${profile.github} and his LinkedIn is ${profile.linkedin}. The contact section has direct links, too.`;
    if (/halochat|messag|firebase/.test(q))
        return `${projects[1].name} is Rishabh’s Android real-time messaging project, built with Java, XML, Firebase, and Room. It includes authentication, email verification, profiles, friends, and messaging, with cloud sync and local message caching.`;
    if (/yenrix|stream/.test(q))
        return 'YENRIX is an Android streaming prototype in progress. It explores seven configurable stream settings and uses Room to save preferences. It is a prototype, not a finished streaming platform.';
    if (/librar|book/.test(q))
        return `${projects[0].name} uses Java, MySQL, HTML, and CSS. It covers book creation, search, updates, deletion, and issue/return records.`;
    if (/experien|intern|nullclass|oasis|feynn|work history/.test(q))
        return experience.map(e => `${e.company}: ${e.role}, ${e.date}. ${e.detail}`).join('\n\n');
    if (/skill|stack|technolog|java|spring|python|backend|android/.test(q))
        return 'His main focus is Java and Spring Boot backends, REST APIs, SQL, and Android development. He also works with Python, Firebase, Room, Git, and LLM API integrations. The About section has a quick overview.';
    if (/educat|graduate|degree|college|study/.test(q))
        return profile.education + '.';
    if (/blog|note|article/.test(q))
        return 'The Field notes section has three draft notes about API contracts, background jobs, and local caching. Open any note to read it. They are draft content for this portfolio.';
    if (/loop|pet|night|dark|light|theme/.test(q))
        return 'I’m Loop, the little yarn guide. In Auto mode, the page follows your local time: light from 7am to 7pm, dark overnight. You can also choose Light or Dark yourself. At night I get a little sleepy, but you can still ask me about the portfolio.';
    if (/project|built|build/.test(q))
        return 'Explore the Library Management System (Java and MySQL), HaloChat (Android messaging with Firebase and Room), and YENRIX (an Android streaming prototype in progress). Select a project to see the details.';
    if (/who|about|rishabh|introduc|hello|^hi\b/.test(q))
        return `${profile.name} is a ${profile.role.toLowerCase()} from ${profile.location}. ${profile.intro}`;

    return 'I can help with Rishabh’s projects, skills, internships, education, résumé, or contact details. Try “Tell me about HaloChat” or “What is his backend experience?” For anything not in the portfolio, it is best to ask Rishabh directly.';
}
export function resolveTheme(mode, hour) {
    return mode === 'auto' ? (hour >= 7 && hour < 19 ? 'light' : 'dark') : mode;
}
