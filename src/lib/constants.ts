export const LINKS = {
  github: 'https://github.com/kylescudder',
  linkedin: 'https://www.linkedin.com/in/kyle-scudder-9417a861/',
  mail: 'mailto:kyle@kylescudder.co.uk',
  instagram: 'https://www.instagram.com/scudderkyle/',
  discord: 'https://discordapp.com/users/littlescud',
  letterboxd: 'https://letterboxd.com/LITTLESCUD/',
  rhiannbulldesigns: 'https://rhiannbulldesigns.co.uk'
}

// ProjectsPage
export const PROJECTS = [
  {
    TEXT: 'Little Paws',
    HREF: 'https://github.com/kylescudder/little-paws',
    DESCRIPTION:
      'A warm pixel-art café management game for iPhone and iPad, run with a team of cats.',
    UPDATE:
      'Merged: patio tables that seat guests, who move indoors when it rains. In progress: larger tap targets with panels kept clear of the dock, and iOS UI tests that run each test class in its own process.'
  },
  {
    TEXT: 'Postarr',
    HREF: 'https://github.com/kylescudder/postarr',
    DESCRIPTION:
      'A portrait cinema display for Emby, showing the poster, title and progress of whatever is playing.',
    UPDATE:
      'New this week: the poster display with per-device playback and server-side settings, member sign-in and profiles, browser tests, a container image published from CI, and deployment from the shared Compose stack.'
  },
  {
    TEXT: 'Docker Compose',
    HREF: 'https://github.com/kylescudder/docker-compose',
    DESCRIPTION: 'My Docker Compose files for the apps I self-host.',
    UPDATE:
      'Merged: Postarr joined the media stack alongside Trackarr, with configuration, update and rollback notes.'
  },
  {
    TEXT: 'Trackarr',
    HREF: 'https://github.com/kylescudder/trackarr',
    DESCRIPTION:
      'An Emby watch history drawn as a timeline: who watched what, and for how long.',
    UPDATE:
      'Merged: films paused several times now keep their full watch time instead of ending at the first pause.'
  },
  {
    TEXT: 'Postroom',
    HREF: 'https://github.com/kylescudder/postroom',
    DESCRIPTION:
      'A private workspace for email rules, inbox previews and a record of every sorting decision.',
    UPDATE:
      'Merged: an unconfirmed move now holds back only that email instead of every sweep, with automatic reconciliation and a Problems page for held emails, failed sweeps and account errors.'
  }
]

export const EXPERIENCE = [
  {
    company: 'Crimson Tide',
    location: 'Royal Tunbridge Wells, Kent, United Kingdom',
    position: 'Senior Back End Developer',
    start: 'May 2025',
    link: 'https://mpro5.com/',
    end: 'Current',
    tasks: [
      'Mentor and coach junior and mid-level engineers through regular pair-programming and code reviews, accelerating their ramp-up and autonomy.',
      'Led Shape Up methodology cycles across the development team, helping give estimates for scopes, allowing an appetite to be determined, and to track bets to ensure scoped, high-value deliveries.',
      'Participated in interviews for new junior and mid-level candidates, helped shape the technical portion of the process, and onboarding.',
      'Implemented security best practices, including data encryption and access controls, to safeguard sensitive information.'
    ]
  },
  {
    company: 'Crimson Tide',
    location: 'Royal Tunbridge Wells, Kent, United Kingdom',
    position: 'Back End Developer',
    start: 'September 2023',
    link: 'https://mpro5.com/',
    end: 'May 2025',
    tasks: [
      'Developed and maintained server-side applications using C# and .NET Core, with a focus on high-performance, scalable architecture.',
      'Built and optimized RESTful and GraphQL APIs for data exchange between server and client, enhancing application speed and reliability.',
      'Collaborated with external and contractor developers and cross-functional teams to define requirements, align on deliverables, and optimize application performance.',
      'Implemented security best practices, including data encryption and access controls, to safeguard sensitive information.'
    ]
  },
  {
    company: 'Paloma Systems Ltd',
    location: 'Brighton, East Sussex, United Kingdom',
    position: 'Lead Software Developer',
    link: 'https://paloma.co.uk/',
    start: 'September 2022',
    end: 'September 2023',
    tasks: [
      'Led a team of developers through the full software development lifecycle, from initial requirements gathering and design to deployment and post-launch support, ensuring project milestones were met.',
      'Provided technical guidance and mentorship to junior developers, facilitating skill development and fostering a collaborative team environment.',
      'Coordinated with stakeholders to define project goals, scope, and technical requirements, translating business objectives into actionable development plans.',
      'Conducted code reviews and enforced coding standards to ensure code quality, maintainability, and adherence to company and industry best practices.',
      'Managed project timelines, resource allocation, and risk mitigation to ensure on-time and within-budget delivery of high-impact projects.'
    ]
  },
  {
    company: 'Paloma Systems Ltd',
    link: 'https://paloma.co.uk/',
    location: 'Brighton, East Sussex, United Kingdom',
    position: '.NET Developer',
    start: 'November 2016',
    end: 'September 2022',
    tasks: [
      'Designed, developed, and maintained applications using the .NET framework, focusing on C#, ASP.NET, and Entity Framework to create robust, scalable solutions.',
      'Implemented RESTful APIs and integrated third-party services to enhance functionality and interoperability of applications.',
      'Utilized Microsoft SQL Server for data storage, creating optimized queries, stored procedures, and database structures to support application requirements.',
      'Ensured high code quality by writing unit tests, conducting code reviews, and adhering to software best practices and design patterns.'
    ]
  },
  {
    company: 'Paloma Systems Ltd',
    link: 'https://paloma.co.uk/',
    location: 'Brighton, East Sussex, United Kingdom',
    position: 'Software Support',
    start: 'November 2015',
    end: 'November 2016',
    tasks: [
      'Delivered technical support for software applications, troubleshooting issues and providing effective solutions to ensure minimal disruption for end-users.',
      'Documented known issues, updates, and troubleshooting steps in the knowledge base to improve team efficiency and streamline user assistance.',
      'Collaborated with development teams to relay bug reports, feature requests, and enhancements based on user feedback.',
      'Utilized ticketing systems and monitoring tools to track performance metrics and identify trends in common support issues.'
    ]
  }
]
