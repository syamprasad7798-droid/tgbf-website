// Edit the site's visitor-facing copy here, then run node build.mjs.
export const content = {
  name: "Telugu Global Business Forum", brand: "TGBF",
  tagline: "Fostering entrepreneurship. Building businesses. Connecting Entrepreneurs.",
  description: "Explore the founding vision of the Telugu Global Business Forum, a proposed global nonprofit connecting entrepreneurs, mentors and investors.",
  nav: [["About","about"],["Benefits","benefits"],["Committees","committees"],["Events","events"],["Roadmap","roadmap"],["Contact","contact"]],
  ui: {skip:"Skip to content",menu:"Menu",close:"Close",scroll:"Scroll to explore",next:"Next events",previous:"Previous events", top:"Back to top", plus:"Explore the Vision"},
  hero: {kicker:"Founding Vision",first:"Telugu Global",second:"Business Forum",join:"Become a Founding Member"},
  about: {kicker:"Who we are",title:"A community for people building businesses.",subtitle:"A global network, built for business.",intro:"TGBF is a proposed global nonprofit built around business growth, uniting the people who create, fund and scale enterprises across the Telugu diaspora.", together:"We bring together", audience:["Entrepreneurs","Startup Founders","Business Owners","Professionals","Investors","Mentors","Students","Industry Leaders"]},
  principles:[
    ["Vision",["To build an inclusive entrepreneurial ecosystem where individuals with ideas and ambition can access the right mentorship, resources, and connections to turn their vision into reality, while empowering women in business and inspiring the next generation of entrepreneurs."]],
    ["Mission",["Foster entrepreneurship","Support business creation","Enable mentorship","Encourage innovation","Build global partnerships","Promote lifelong learning"]],
    ["Goals",["Build a collaborative ecosystem","Encourage entrepreneurship","Connect founders and mentors","Promote innovation","Support startups","Enable strategic partnerships","Foster global collaborations","Inspire future entrepreneurs"]]
  ],
  benefits:{kicker:"Membership",title:"What Members Gain",items:[
    ["Business Growth","Business networking","Partnerships","Referrals","Market access"],
    ["Learning","Monthly webinars","Workshops","Industry sessions","Leadership talks"],
    ["Startup Support","Mentorship","Investor connections","Pitch guidance","Business validation"],
    ["Community","Global network","Peer learning","Collaboration","Exclusive events"]],
    strip:"Outcomes",outcomes:[["Revenue Momentum","High-value referrals, a partnership pipeline and earlier visibility into deals."],["Capital Access","Investor introductions, funding readiness and sponsorship opportunities."],["Global Market Reach","Diaspora connections, cross-border market access and introductions to local business owners."],["Credibility & Influence","Speaking opportunities, leadership roles and a trusted business reputation."]]},
  guidance:{kicker:"Mentorship & guidance",title:"Guidance from those who have built it.",intro:"The planned mentor network will help founders validate business ideas, prepare pitches and connect with investors.",request:"Request Guidance",mentor:"Become a Mentor",placeholder:"Mentor profile — coming soon"},
  events:{kicker:"Planned gatherings",title:"Flagship Events",intro:"Flagship events will bring founders, investors, partners and community leaders together to turn relationships into business opportunities.",date:"Dates to be announced",items:["Global Business Summit","Startup Demo Day","Investor Forum","AI & Innovation Summit","Women in Business Conference","Leadership Awards","Student Startup Challenge"]},
  join:{kicker:"Join the founding journey",title:"Become a Founding Member.",intro:"We are building a global ecosystem where entrepreneurs and professionals collaborate, innovate, mentor, invest and grow together. Your ideas, leadership and participation can shape its future.",end:"Let’s Build Together",verbs:"Connect · Collaborate · Create · Grow",roles:["Entrepreneur","Business Owner","Startup Founder","Professional","Investor","Mentor","Student","Industry Expert"],needs:["Networking","Mentorship","Funding","Partnerships","Market access","Learning"]},
  form:{heading:"Membership interest",name:"Full name",email:"Email",phone:"Phone / WhatsApp",location:"Country and city",role:"I am a",company:"Company / Startup (optional)",need:"What do you need most?",message:"Message (optional)",choose:"Select an option",consent:"I agree to be contacted by TGBF about founding membership.",submit:"Register interest",preview:"Preview form. You can try it before registration opens.",demoSuccess:"Your interest form passed validation. Registration opens once TGBF connects its membership service.",success:"Thank you. TGBF has received your interest form.",failure:"Your submission could not be sent. Please try again.",busy:"Sending…"},
  footer:{tagline:"A global community for entrepreneurs.",description:"A proposed global nonprofit connecting founders, mentors and investors.",links:"Quick links",contact:"Contact",phone:"+1 214 785-5046",contactEmail:"info@tgbf.com",newsletter:"Newsletter",signup:"Sign up",email:"Email address",social:["LinkedIn","X","Instagram","YouTube","WhatsApp"],soon:"Social channels coming soon",newsletterDemo:"Your email passed validation. Newsletter signup opens when the mailing list is connected.",newsletterSuccess:"You’re on the mailing list.",copyright:"© 2026 Telugu Global Business Forum. All rights reserved."}
};

export const pages = {
  nav: [["Home","/"],["Committees","/committees/"],["Membership","/membership/"],["Sponsorship","/sponsorship/"],["Events","/events/"],["Contact","/contact/"]],
  founder: {name:"Srinivasulu Mupparaju", title:"Founder and CEO of RealOneInvest · Member of Forbes Business Council", intro:"Srinivasulu “Srini” Mupparaju is a healthcare investor, the founder and CEO of RealOneInvest, and a 2026 member of Forbes Business Council. He started the Telugu Global Business Forum to bring people together and help them build businesses."},
  mission: [
    "Give aspiring founders a place to exchange ideas with people who have started businesses.",
    "Help founders test an idea and understand the first decisions involved in starting a company.",
    "Connect entrepreneurs seeking guidance with mentors who can share practical experience.",
    "Bring students, founders and professionals together to explore new ideas and technologies.",
    "Help members find collaborators across industries and markets worldwide.",
    "Create opportunities to keep learning through workshops, webinars and leadership conversations."
  ],
};

export const audienceDetails = [
  ['growth', 'Exploring a business idea'],
  ['startup', 'Building an early-stage company'],
  ['shop', 'Growing an established enterprise'],
  ['briefcase', 'Sharing industry experience'],
  ['capital', 'Discovering emerging businesses'],
  ['people', 'Guiding the next founder'],
  ['book', 'Learning how businesses begin'],
  ['globe', 'Connecting sectors and markets']
];

export const committeeRecords = [
  {
    "name": "Executive Committee",
    "remit": "Founding priorities and coordination",
    "focus": [
      "Set founding priorities",
      "Coordinate work across committees",
      "Guide the phased launch"
    ],
    "profile": {
      "purpose": "In the founding phase, every proposed program needs someone to make decisions and someone to carry them out. The Executive Committee would help the forum choose what to launch first, agree on responsibilities and keep committee plans aligned.",
      "activities": [
        "Review proposals against the forum’s goal of helping entrepreneurs start businesses and reach customers.",
        "Bring committee leads together to resolve shared needs such as speakers, volunteers and venues.",
        "Publish a launch roadmap showing what is ready, what needs a decision and who owns the next step."
      ],
      "people": "Founders, nonprofit organizers and community volunteers with experience turning a shared plan into work across several teams.",
      "invitation": "Describe a program you helped launch and one decision that made a difference."
    },
    "session": [
      "Choose a founding pilot",
      "Two committee leads would present competing proposals. Volunteers would compare the member need, the people available to deliver the work and how each team would know whether to continue.",
      "A decision note naming the pilot owner, the first milestone and the date to review it."
    ]
  },
  {
    "name": "Technology & AI",
    "remit": "Technology and industry learning",
    "focus": [
      "Explore practical uses of AI",
      "Share emerging technology insights",
      "Shape industry learning sessions"
    ],
    "profile": {
      "purpose": "A small business considering a new tool needs to know what task it improves and how to tell whether it works. This committee would bring technical practitioners and business owners together to evaluate technology against everyday operating needs.",
      "activities": [
        "Demonstrate a practical workflow such as sorting customer enquiries using sample data.",
        "Compare a manual process with a trial of an AI tool, checking accuracy, time and cost.",
        "Invite practitioners to explain where a person should review automated outputs."
      ],
      "people": "Engineers, AI practitioners and business operators who can demonstrate a tool or bring a process worth improving.",
      "invitation": "Describe one recurring task in your business that you would like the group to examine."
    },
    "session": [
      "Put a tool through a real task",
      "An operator would bring a sample of non-sensitive enquiries and show how the team handles them today. Participants would trial a tool on the same examples and review both the time saved and the mistakes introduced.",
      "A comparison sheet showing where the tool helps, where a person needs to check the work and whether a pilot is worthwhile."
    ]
  },
  {
    "name": "Events & Programs",
    "remit": "Flagship events and workshops",
    "focus": [
      "Design year-round gatherings",
      "Develop workshop proposals",
      "Coordinate the proposed event calendar"
    ],
    "profile": {
      "purpose": "A good forum event should help a participant do something afterward, whether that is revising a pitch or following up with a buyer. This committee would work with subject experts to design gatherings around those outcomes.",
      "activities": [
        "Develop networking sessions and learning events between annual summits.",
        "Pair each workshop proposal with a facilitator, an audience and a practical exercise.",
        "Coordinate program calendars and gather participant feedback before repeating a format."
      ],
      "people": "Event producers, facilitators, speakers and volunteers who can plan a session or host participants on the day.",
      "invitation": "Propose a session and name one thing attendees should be able to do by the end."
    },
    "session": [
      "Design a workshop around a member question",
      "Organizers would turn a question such as “How do I find my first distributor?” into a working session. They would select a practitioner, outline an exercise and decide how attendees could follow up.",
      "A session brief with an audience, facilitator, exercise and a concrete takeaway."
    ]
  },
  {
    "name": "Women in Business",
    "remit": "Encouraging more women to start and grow their own businesses",
    "focus": [
      "Explore a business idea",
      "Find guidance for the first steps",
      "Reach customers and funding networks"
    ],
    "profile": {
      "spotlight": "If you’ve ever thought about turning a skill or an idea into a business, we’d love to hear from you. TGBF aims to help more women take that first step with practical guidance, a mentor to learn from and introductions to people who could become their first customers.",
      "purpose": "We want more women to see starting a business as something they can do. You might have a skill you’d like to earn from, a problem you know how to solve, or simply a question about where to begin. Our aim is to help you find the support you need at each stage, from exploring an idea to making your first sale and growing beyond it.",
      "activities": [
        "Offer small workshops where women can explore what they might sell, who would buy it and how to test interest before spending money.",
        "Connect aspiring entrepreneurs with experienced women business owners who can talk through startup costs, pricing and the day-to-day work of running a business.",
        "Help women find opportunities to meet buyers and business partners. For those exploring finance, arrange conversations with funding professionals about available options and how to prepare."
      ],
      "people": "Women exploring entrepreneurship for the first time are welcome, including those still looking for an idea. Women already in business, mentors, buyers and funding professionals can contribute by sharing experience or making an introduction.",
      "invitation": "What would make it easier for you to start? Tell us what you enjoy doing, the business you’re imagining or the question you’d like a mentor to help you answer."
    },
    "session": [
      "Turn a skill into a first offer",
      "Bring a skill you enjoy using, such as tutoring, cooking or designing. With a mentor and other aspiring founders, you could choose one type of customer, sketch a simple offer and work out what it would cost to try. Together, you could practice asking a potential customer what they need.",
      "A first offer in your own words, an estimate of your starting costs and one person you could speak with to test the idea."
    ]
  },
  {
    "name": "International Relations",
    "remit": "Global and cross-border connections",
    "focus": [
      "Connect business communities across borders",
      "Build international relationships",
      "Exchange knowledge about local markets"
    ],
    "profile": {
      "purpose": "Entering a new country often starts with basic questions about buyers, sales channels and local business customs. This committee would help business communities in different places exchange that practical knowledge.",
      "activities": [
        "Arrange market briefings led by members with direct experience selling in a region.",
        "Explore cross-border introductions for founders with a specific market question.",
        "Collect local market observations with dates and sources so founders can follow up."
      ],
      "people": "Cross-border business owners, diaspora organizers and professionals who know a regional market through firsthand work.",
      "invitation": "Name the region you know and a question you could help a visiting founder answer."
    },
    "session": [
      "Compare two routes into a market",
      "A local distributor and a founder who sells directly would compare how each reaches buyers in one sector. Visiting founders could ask about lead times, introductions and which assumptions need local verification.",
      "A market-entry worksheet comparing two channels, their open questions and the next person to consult."
    ]
  },
  {
    "name": "Legal & Governance",
    "remit": "Organizational governance",
    "focus": [
      "Support organizational registration",
      "Explore governance practices",
      "Clarify roles and responsibilities"
    ],
    "profile": {
      "purpose": "As TGBF takes shape, volunteers need clarity about who can make a decision and where it is recorded. This committee would help the founding team organize governance questions and prepare them for qualified review.",
      "activities": [
        "Prepare a list of registration questions for the founding team and its advisers.",
        "Draft committee charters setting out responsibilities and how decisions are documented.",
        "Develop a simple process for declaring interests and recording meeting decisions."
      ],
      "people": "Governance volunteers, qualified legal professionals and nonprofit administrators with experience preparing charters or board records.",
      "invitation": "Describe a governance process you have helped a volunteer-led organization put into practice."
    },
    "session": [
      "Walk through a committee decision",
      "Volunteers would use a fictional sponsorship proposal to test a draft charter. They would trace who can approve the proposal, how an interest is declared and where the decision should be recorded.",
      "A sample decision record and a list of charter questions for qualified review."
    ]
  },
  {
    "name": "Digital Media",
    "remit": "Digital communications",
    "focus": [
      "Communicate founding updates",
      "Share program information",
      "Coordinate the forum’s digital channels"
    ],
    "profile": {
      "purpose": "Members need to know which programs are proposed, which event dates are confirmed and when registration opens. This committee would help the forum publish clear updates that readers can trust and act on.",
      "activities": [
        "Build an editorial calendar around confirmed program milestones.",
        "Turn organizer briefs into accessible web updates with dates, contact details and clear next steps.",
        "Prepare founder interviews and event recaps with contributors’ permission."
      ],
      "people": "Writers, editors, photographers, designers and accessibility-minded web contributors who can make program information easier to use.",
      "invitation": "Suggest a founder story or share the kind of digital content you would like to help produce."
    },
    "session": [
      "Edit a forum announcement",
      "An organizer and an editor would work from a sample event brief. They would identify which details are confirmed, check permission for any images and test whether a reader can find the date and next step on a phone.",
      "A publishable draft and a short list of facts that still need confirmation."
    ]
  },
  {
    "name": "Student & Young Entrepreneurs",
    "remit": "From a first idea to a first customer",
    "focus": [
      "Discover a customer need",
      "Test a small offer",
      "Prepare for a first pitch"
    ],
    "profile": {
      "purpose": "This committee welcomes students and young people who are curious about starting a business. Members could bring a campus problem, a skill or an early prototype and work with peers and mentors to find out who would use it.",
      "activities": [
        "Practice interviewing someone who experiences the problem you want to solve.",
        "Work with other young founders to turn an idea into a sample, a demo or a first service.",
        "Invite alumni and business owners to give feedback before a student showcase."
      ],
      "people": "Students, young founders, educators, alumni and mentors who enjoy helping first-time entrepreneurs.",
      "invitation": "Share an idea you would like to test or a skill you could teach."
    },
    "session": [
      "Test an idea on campus",
      "Teams would describe a problem, sketch the simplest offer and rehearse an interview with a potential customer.",
      "A one-page experiment and a first customer question."
    ]
  },
  {
    "name": "Finance, Sponsorship & Membership",
    "remit": "Member services, community engagement and financial stewardship",
    "focus": [
      "Welcome and connect members",
      "Plan program budgets",
      "Develop sponsor relationships"
    ],
    "profile": {
      "purpose": "This committee would connect membership and community needs with the resources to support them. It would welcome new members, listen to their priorities and help organizers budget for the programs members want.",
      "activities": [
        "Host introductions where members can ask for help and offer experience.",
        "Estimate costs, review available resources and document spending decisions.",
        "Match a program’s needs with relevant sponsors and agree on contributions and recognition."
      ],
      "people": "Community organizers, finance professionals, sponsor representatives and volunteers interested in the member experience.",
      "invitation": "Tell us how you could welcome new members, plan a budget or help develop a sponsorship proposal."
    },
    "session": [
      "Budget a member workshop",
      "Use a sample member request to plan a workshop, estimate costs and outline a sponsorship opportunity.",
      "A program budget and a short plan for welcoming participants."
    ]
  },
  {
    "name": "Real Estate",
    "remit": "Property markets and real estate entrepreneurship",
    "focus": [
      "Understand a local market",
      "Build a project team",
      "Evaluate operating costs"
    ],
    "profile": {
      "purpose": "Members could learn how owners, developers, brokers and service providers evaluate a local property opportunity and find customers.",
      "activities": [
        "Discuss how operators compare locations, demand and potential uses.",
        "Explore the roles of brokers, contractors and property managers.",
        "Compare sample estimates for renovation, maintenance and occupancy."
      ],
      "people": "Property entrepreneurs, brokers, developers and professionals who operate or maintain buildings.",
      "invitation": "Share the market or property service you would like to explore."
    },
    "session": [
      "Review a sample property brief",
      "Members would compare two fictional locations for a new business and identify the facts they would need before visiting either site.",
      "A site-visit checklist and questions for a local property professional."
    ]
  },
  {
    "name": "Health Care",
    "remit": "Building businesses that serve patients and providers",
    "focus": [
      "Understand a service gap",
      "Learn from operators",
      "Prepare a pilot proposal"
    ],
    "profile": {
      "purpose": "This committee would bring health care founders and operators together to understand service gaps, learn how providers buy services and test business ideas with the people who would use them.",
      "activities": [
        "Map a practical challenge in a clinic, care setting or administrative workflow.",
        "Invite health care leaders to explain procurement, staffing and service delivery.",
        "Define a small operational test and the people whose input it needs."
      ],
      "people": "Health care entrepreneurs, clinicians, administrators, technology builders and investors with sector experience.",
      "invitation": "Describe a service challenge or an operational lesson you could share."
    },
    "session": [
      "Map a clinic workflow",
      "Use a fictional appointment process to identify delays and sketch a service that could improve scheduling.",
      "A workflow sketch, a user question and an operational measure to test."
    ]
  },
  {
    "name": "Retail & Local Services",
    "remit": "Starting and growing shops and service businesses",
    "focus": [
      "Understand local demand",
      "Price a product or service",
      "Reach your first customers"
    ],
    "profile": {
      "purpose": "A shop owner choosing what to stock and a swim instructor planning a first class face a similar question. Will enough people nearby pay for what they offer? This committee would bring owners together to compare how they test demand, set prices and earn repeat business.",
      "activities": [
        "Talk with potential customers about what they buy, which classes they attend and what is missing nearby.",
        "Compare the costs behind a product sale, a tutoring session or a group lesson.",
        "Try a small launch, such as a pop-up shop or a trial class, and track how many customers return."
      ],
      "people": "Shop owners, online retailers, tutors, dance teachers, sports coaches, swim school operators and people preparing to start a local business.",
      "invitation": "Tell us about the product you sell or the service you offer, and one question you would like to discuss with other owners."
    },
    "session": [
      "Plan a first sale or booking",
      "Choose one product, class or service. Estimate the cost of delivering it and work out how many sales or bookings would cover that cost.",
      "A trial price and a small launch plan you can test with local customers."
    ]
  },
  {
    "name": "Hospitality",
    "remit": "Entrepreneurship in guest services, food and lodging",
    "focus": [
      "Map the guest experience",
      "Plan for busy periods",
      "Build repeat business"
    ],
    "profile": {
      "purpose": "Hospitality entrepreneurs could share how they design a guest experience, manage day-to-day operations and bring customers back.",
      "activities": [
        "Follow a sample visit from first enquiry to checkout.",
        "Compare approaches to staffing, supplies and reservations.",
        "Discuss how operators handle feedback and encourage return visits."
      ],
      "people": "Hotel and restaurant operators, caterers, guest-service professionals and aspiring hospitality founders.",
      "invitation": "Share the guest experience you want to create or an operating challenge you have solved."
    },
    "session": [
      "Prepare for a busy weekend",
      "Use a sample booking forecast to plan staffing, supplier orders and guest communications.",
      "A service plan and a checklist for the shift lead."
    ]
  },
  {
    "name": "Annual Summit",
    "remit": "Designing the forum’s annual gathering",
    "focus": [
      "Shape the agenda",
      "Coordinate speakers and hosts",
      "Plan the attendee experience"
    ],
    "profile": {
      "purpose": "This committee would lead planning for the proposed Annual Summit, bringing founders, investors, students and industry specialists together around practical business questions.",
      "activities": [
        "Collect questions from the committees and develop sessions around them.",
        "Match session topics with facilitators and practitioners.",
        "Map registration, accessibility, networking and post-event follow-up."
      ],
      "people": "Conference organizers, volunteer hosts, facilitators and members who can propose a practical session.",
      "invitation": "Suggest a summit topic, speaker perspective or way to help on the day."
    },
    "session": [
      "Build a summit session",
      "Choose a founder question and plan its discussion format, contributors and audience takeaway.",
      "A session proposal for the summit planning team."
    ]
  }
];

export const officerRoles = ["Chairperson", "Vice Chair", "Secretary", "Treasurer"];
// Key confirmed officers by committee name, then role, using { name, photo }.
export const officers = {};
export const membershipPlans = [{name:"Annual", price:"$99", term:"per year"}, {name:"Lifetime", price:"$999", term:"one-time"}];

export const sponsorship = {
  title: "Become a Founding Sponsor",
  value: "Help founders find mentors, reach customers and learn from other business owners.",
  note: "TGBF is a proposed nonprofit. These opportunities and benefits are planned. The forum and each sponsor would agree on the details before making a commitment.",
  enquire: "Enquire now", opportunities: "View opportunities", eventLink: "Sponsor this event",
  whyTitle: "Why sponsor?",
  reasons: [
    ["Reach founders and business owners", "Meet people working through the practical questions of starting and growing a business."],
    ["Build brand visibility", "Introduce your organisation through agreed placements in forum communications and event materials."],
    ["Share your expertise", "Propose a speaker who can help founders solve a specific business problem."],
    ["Support new and women entrepreneurs", "Help create mentoring sessions and peer discussions for first-time founders and women in business."]
  ],
  showcase: "Founding sponsor showcase",
  tentative: "Tentative lineup · sponsorships to be confirmed",
  sponsorRows: [
    {tier:"Title", brands:[["RealOneInvest","realone.webp","https://realoneinvest.com/"]]},
    {tier:"Platinum", brands:[["Articella","articella.svg","https://www.articella.com/"],["ZIV","ziv.svg","https://www.ziv.care/"]]},
    {tier:"Gold", brands:[["Articella","articella.svg","https://www.articella.com/"],["Ziv Care","ziv.svg","https://www.ziv.care/"]]},
    {tier:"Silver", slots:3},
    {tier:"Community Partner", slots:5}
  ],
  tiersTitle: "Annual sponsorship tiers", price: "[price to be confirmed]",
  tiers: [
    ["Title","Support the forum’s annual programme as a whole."],
    ["Platinum","Build a presence across a selection of flagship gatherings."],
    ["Gold","Connect with founders around a particular business topic."],
    ["Silver","Support a selected gathering and its participants."],
    ["Community Partner","Contribute local expertise, outreach or in-kind support."]
  ],
  caption: "Planned annual benefits by tier", scrollHint: "Scroll across to compare tiers.",
  comparison: [
    ["Logo placement","Lead recognition","Prominent recognition","Programme materials","Selected event materials","Partner listing"],
    ["Event passes","Allocation by agreement","Allocation by agreement","Allocation by agreement","Selected event","By arrangement"],
    ["Speaking slot","Keynote considered","Panel considered","Session considered","By arrangement","By arrangement"],
    ["Booth","Priority space considered","Exhibit space considered","Shared space considered","By arrangement","By arrangement"],
    ["Newsletter mentions","Lead acknowledgement","Sponsor feature","Programme mention","Event mention","Partner mention"],
    ["Social mentions","Campaign recognition","Sponsor feature","Programme mention","Event mention","Partner mention"],
    ["Committee involvement","Cross-programme discussion","Programme collaboration","Relevant committee","Event planning input","Community outreach"]
  ],
  eventsTitle: "Sponsor an event", programsTitle: "Sponsor a program",
  programs: [
    ["Women in Business","Support peer connections and practical guidance for women starting or growing a business."],
    ["Student Startup Challenge","Help students test an idea, practise a pitch and learn from founder feedback."],
    ["Technology & AI","Support discussions about applying new tools to everyday business problems."],
    ["Mentorship","Help early-stage founders connect with experienced business owners."]
  ],
  extrasTitle: "Event add-ons", extras: ["Lunch","Networking reception","Badges and lanyards","Awards"],
  stepsTitle: "How it works",
  steps: [["Enquire","Tell us what you would like to support."],["Discuss","Explore the audience, format and available opportunities with the forum."],["Confirm","Agree in writing on the contribution, benefits and timing."],["Get recognised","The forum would recognise your support through the agreed channels."]],
  faqTitle: "Frequently asked questions",
  faq: [
    ["Can we create a custom package?","Yes. Tell us which event, program or audience interests you so we can discuss a suitable combination."],
    ["Can we offer in-kind support?","We welcome enquiries about venues, equipment, meals and professional services. The forum would confirm what is useful for each activity."],
    ["How would payment work?","Pricing and payment arrangements would be confirmed in writing. This page does not collect payment."],
    ["When would benefits start?","The agreed sponsorship terms would set the start date and delivery schedule for each benefit."]
  ],
  formTitle: "Sponsorship enquiry", preview: "Preview only. This form does not send your details. Email or call the forum to make an enquiry.",
  groups: ["Annual tier","Event","Program"], country: "Country", interest: "Sponsorship interest", message: "Message",
  consent: "I agree to be contacted by TGBF about this sponsorship enquiry.",
  check: "Check preview", checked: "Preview checked. Your details have not been sent. Please email or call TGBF to enquire."
};
