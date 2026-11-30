import type { Page } from './types'

// Work Page
export const WORK: Page = {
  TITLE: 'Work',
  DESCRIPTION: 'Places I have worked.'
}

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
    TEXT: 'Moss',
    HREF: 'https://github.com/kylescudder/moss',
    DESCRIPTION:
      'An iOS travel companion for planning shared trips and itineraries.',
    UPDATE:
      'Merged: Apple Maps transport routes with travel-time estimates, and unlimited plan photos with favourites.'
  },
  {
    TEXT: 'Deadwax Club',
    HREF: 'https://github.com/kylescudder/deadwaxclub',
    DESCRIPTION:
      'An offline-first iOS app for vinyl collections, wishlists and shared lists.',
    UPDATE:
      'Merged: shared sharing core, Apple sign-in name fix and PostHog in place of Sentry. In progress: one PostHog project across the apps.'
  },
  {
    TEXT: 'Diald',
    HREF: 'https://github.com/kylescudder/dialdclub',
    DESCRIPTION:
      'An offline-first iOS coffee journal for beans, brews and tasting notes.',
    UPDATE:
      'Merged: complimentary access in shared billing, Apple sign-in name fix and PostHog in place of Sentry. In progress: one PostHog project across the apps.'
  },
  {
    TEXT: 'Big Day Planner',
    HREF: 'https://github.com/kylescudder/big-day-planner',
    DESCRIPTION:
      'A wedding RSVP site where guests reply, choose menus and request songs.',
    UPDATE:
      'Merged: guest-list layout fixes for mobile and a wrong-password sign-in test.'
  },
  {
    TEXT: 'The Date Pot',
    HREF: 'https://github.com/kylescudder/the-date-pot',
    DESCRIPTION:
      'A shared list of films, places to eat, things to do, coffee shops and vinyl for couples.',
    UPDATE:
      'Merged: route modules split from React views, and a password sign-in journey test.'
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
