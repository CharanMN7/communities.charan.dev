export interface Resource {
  sectionTitle: string;
  sectionContent: {
    title: string;
    listType: 'ol' | 'ul';
    listItems: {
      title: string;
      href: string;
    }[];
  }[];
}

export const resources: Resource[] = [
  {
    sectionTitle: 'Community Foundations',
    sectionContent: [
      {
        title: 'Getting Started',
        listType: 'ol',
        listItems: [
          {
            title: 'The Art of Community (Jono Bacon) — free book',
            href: 'https://www.jonobacon.org/books/the-art-of-community/',
          },
          {
            title: 'Building Community by Richard Millington',
            href: 'https://www.feverbee.com/building-community/',
          },
          {
            title: 'Get Together — How to Build a Community (GitBook, free)',
            href: 'https://www.gettogether.community/',
          },
        ],
      },
      {
        title: 'Strategy & Psychology',
        listType: 'ol',
        listItems: [
          {
            title: 'FeverBee Community Management Resources',
            href: 'https://www.feverbee.com/resources/',
          },
          {
            title: 'CMX — The SPACES Model for community value',
            href: 'https://cmx.io/the-spaces-model/',
          },
          {
            title: 'Understanding the Community Lifecycle',
            href: 'https://blog.feverbee.com/2011/10/the-community-lifecycle.html',
          },
        ],
      },
    ],
  },
  {
    sectionTitle: 'Tools & Platforms',
    sectionContent: [
      {
        title: 'Community Platforms',
        listType: 'ul',
        listItems: [
          {
            title: 'Discord — chat-first communities',
            href: 'https://discord.com/',
          },
          {
            title: 'Circle — community platform for creators',
            href: 'https://circle.so/',
          },
          {
            title: 'Discourse — modern forum software',
            href: 'https://www.discourse.org/',
          },
        ],
      },
      {
        title: 'Events & Meetups',
        listType: 'ul',
        listItems: [
          {
            title: 'Luma — host events and gatherings',
            href: 'https://lu.ma/',
          },
          {
            title: 'Meetup — find and build local communities',
            href: 'https://www.meetup.com/',
          },
        ],
      },
      {
        title: 'Communities about Community',
        listType: 'ul',
        listItems: [
          {
            title: 'CMX Hub Community',
            href: 'https://cmx.io/',
          },
          {
            title: 'FeverBee Community Management Forum',
            href: 'https://www.feverbee.com/',
          },
        ],
      },
    ],
  },
];
