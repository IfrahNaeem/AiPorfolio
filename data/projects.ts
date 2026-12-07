export type Project = {
  slug: string; title: string; category: string; year: string; type: 'Selected work' | 'Concept project' | 'Academic project';
  intro: string; summary: string; role: string; timeline: string; tools: string[]; accent: string;
  cover: string; tags: string[]; challenge: string; approach: string[]; solution: string[];
  outcome: string[]; reflection: string; disclaimer?: string;
};

// Add a new project by copying one object below. The slug becomes its URL: /work/your-project-slug
export const projects: Project[] = [
  {
    slug: 'tablemate-ai', title: 'TableMate AI', category: 'AI AUTOMATION · HOSPITALITY', year: '2026', type: 'Concept project',
    intro: 'A conversational reservation assistant that gives restaurant teams their evenings back.',
    summary: 'A human-friendly AI agent concept for handling table enquiries, checking availability, collecting booking details and sending clear confirmations across web chat and WhatsApp.',
    role: 'Product strategy, UX research, conversation design, UI design', timeline: '3-week concept sprint', tools: ['Figma', 'Conversation flows', 'AI agent design', 'WhatsApp UX'], accent: '#c7a5ff',
    cover: 'tablemate', tags: ['AI agent', 'Restaurant operations', 'Conversational UX'],
    challenge: 'Restaurant teams often answer the same questions while also serving guests. Calls and messages arrive at busy moments, booking details get scattered across channels, and customers are left waiting for a simple answer about availability.',
    approach: ['Mapped the guest journey from first enquiry to confirmed booking.', 'Separated tasks the agent can safely handle from situations that need a staff member.', 'Designed short, natural conversation turns that collect only the information needed.', 'Added clear hand-off points for unusual requests, large groups and uncertain availability.'],
    solution: ['A chat-first assistant that answers common questions about opening hours, location and booking policies.', 'A guided reservation flow that collects date, time, party size and a contact method.', 'A confirmation summary that lets guests review details before submitting.', 'A staff hand-off path for special requests and cases that require human judgement.', 'A simple operations view showing new, confirmed and hand-off requests.'],
    outcome: ['A complete end-to-end product concept with guest and staff journeys.', 'A reusable conversation framework for restaurant FAQs and reservations.', 'A clear boundary between automated assistance and staff-controlled decisions.'],
    reflection: 'The most useful automation is not the one that talks the most. It is the one that removes repetitive work while making it obvious when a person should take over.',
    disclaimer: 'Independent concept project. This case study demonstrates product thinking and interaction design; it is not a claim of a live restaurant deployment.'
  },
  {
    slug: 'empowerher', title: 'EmpowerHer', category: 'PRODUCT DESIGN · WEB PLATFORM', year: '2024', type: 'Academic project',
    intro: 'A digital space designed to help women entrepreneurs find guidance, learning and community.',
    summary: 'A final-year project focused on connecting women entrepreneurs with educational resources, mentorship, support and opportunities to contribute to projects.',
    role: 'Team lead, product planning, UX/UI design', timeline: 'Final-year project · Feb–May 2024', tools: ['Figma', 'User flows', 'Web design', 'Project coordination'], accent: '#ffb6c9',
    cover: 'empowerher', tags: ['Women in business', 'Community', 'Education'],
    challenge: 'Useful resources for early-stage entrepreneurs can be difficult to discover and fragmented across platforms. The project set out to bring learning, mentorship and community support into one accessible experience.',
    approach: ['Defined the core audiences and the needs the platform should support.', 'Organised the experience around learning, mentorship, community and contributions.', 'Planned the main user journeys for account management and content discovery.', 'Coordinated the project scope and divided work across the team.'],
    solution: ['User management for member accounts.', 'Content management for educational resources.', 'Communication features to support community interaction.', 'Donation processing and project contribution pathways.', 'A central experience for discovering guidance and support.'],
    outcome: ['Delivered a functional final-year project concept and its core platform features.', 'Practised team leadership, requirements planning and end-to-end product thinking.', 'Connected a social mission with practical platform functionality.'],
    reflection: 'Designing for impact begins with understanding what prevents people from accessing support, then making the next useful action easier to find.'
  },
  {
    slug: 'savor-experience', title: 'Savor', category: 'UI/UX · HOSPITALITY EXPERIENCE', year: '2026', type: 'Concept project',
    intro: 'A considered digital experience for discovering a place to eat and making a reservation.',
    summary: 'A hospitality product exploration that brings restaurant discovery, menu browsing and booking into a calm, cohesive guest journey.',
    role: 'Product design, information architecture, interaction design', timeline: 'Independent exploration', tools: ['Figma', 'Prototyping', 'Responsive UI'], accent: '#ffd49c',
    cover: 'savor', tags: ['Hospitality', 'Discovery', 'Mobile-first'],
    challenge: 'Restaurant websites can make simple tasks feel harder than they need to be. Guests want to understand the atmosphere, scan the menu and make a booking without navigating disconnected pages.',
    approach: ['Prioritised the questions guests ask before choosing a restaurant.', 'Structured content around discovery, menu confidence and booking.', 'Used a mobile-first layout with clear calls to action.', 'Kept visual details warm and editorial rather than overly decorative.'],
    solution: ['A discovery-led landing page with clear restaurant identity.', 'A readable menu presentation with useful categories.', 'A straightforward reservation entry point.', 'Responsive layouts designed for quick mobile decisions.'],
    outcome: ['A cohesive hospitality UX direction suitable for prototyping.', 'A reusable structure for restaurant landing pages and booking journeys.'],
    reflection: 'Hospitality design should feel welcoming before a guest even walks through the door.',
    disclaimer: 'Independent concept exploration. Replace or supplement this entry with verified client work before presenting it as a commissioned project.'
  }
];
