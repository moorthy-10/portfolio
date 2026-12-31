import Ajv from 'ajv';
import raw from './content.json';
import schema from './content.schema.json';

/* content.json is edited by the admin panel. Invalid content stops the build, so the live site stays as it was. */
export type SectionId = 'about' | 'experience' | 'impact' | 'work' | 'freelance' | 'stack' | 'education';
export type BadgeId = 'none' | 'approx' | 'target' | 'client';
type Place = { lat: number; lon: number };

export interface Project {
  title: string; tag: string; description: string; result: string;
  links: { label: string; url: string }[]; tags: string[];
  visual: 'image' | 'wave' | 'workflow' | 'gem' | 'migration';
  image: string; imageAlt: string; caption: string; status: string;
}

export interface Content {
  site: {
    photo: string; name: string; shortName: string; initials: string; jobTitle: string; city: string; countryCode: string;
    email: string; github: string; linkedin: string; resume: string; url: string; title: string; description: string;
    socialTitle: string; socialDescription: string; socialImage: string; knowsAbout: string[];
  };
  theme: Record<'ink' | 'surface' | 'raise' | 'paper' | 'text' | 'muted' | 'dim' | 'accent', string>;
  nav: { items: { section: SectionId; label: string }[]; button: string };
  sections: { id: SectionId; visible: boolean }[];
  hero: {
    prompt: string; lines: string[]; intro: string; button: string;
    terminal: { title: string; command: string; steps: string[]; result: string };
    cards: Record<'voiceLabel' | 'voiceText' | 'chatLabel' | 'chatText' | 'flowLabel' | 'flowText', string>;
  };
  about: { label: string; text: string; status: string; roles: string[]; options: { text: string; icon: string }[]; facts: { label: string; value: string; live: boolean }[] };
  experience: { label: string; heading: string; watermark: string; jobs: { role: string; company: string; dates: string; current: boolean; points: string[] }[] };
  impact: {
    label: string; heading: string;
    badges: Record<'approx' | 'approxMeaning' | 'target' | 'targetMeaning' | 'client' | 'clientMeaning', string>;
    cards: {
      title: string; value: string; suffix: string; label: string; badge: BadgeId;
      comparison: { leftLabel: string; leftValue: string; leftPercent: number; rightLabel: string; rightValue: string; description: string };
      metrics: { label: string; value: string; badge: BadgeId }[]; features: string[]; note: string;
    }[];
  };
  work: { label: string; heading: string; intro: string; projects: Project[]; endText: string };
  freelance: {
    label: string; heading: string; text: string; currency: string; earned: number; earnedLabel: string; countriesLabel: string;
    services: string[]; mapDescription: string; home: Place & { code: string; name: string };
    countries: (Place & { code: string; name: string; labelSide: 'above' | 'left' | 'below' })[]; cities: (Place & { name: string })[];
  };
  stack: { label: string; heading: string; groups: { name: string; tools: { name: string; icon: string; color: string }[] }[]; alsoLabel: string; also: string[] };
  education: { label: string; items: { degree: string; place: string; dates: string; grade: string }[]; areasTitle: string; areas: { name: string; icon: string }[] };
  contact: { label: string; heading: string; text: string; status: string; linksTitle: string; formTitle: string; topics: string[]; messageHint: string; button: string };
}

const ajv = new Ajv({ strict: false, allErrors: true });
if (!ajv.validate(schema, raw)) {
  throw new Error('src/data/content.json is not valid:\n' + ajv.errors!.map((e) => `  ${e.instancePath || '/'} ${e.message}`).join('\n'));
}
export const content = raw as unknown as Content;

export const visibleSections = content.sections.filter((s) => s.visible).map((s) => s.id);
/** Two-digit number of a section as shown on the page. */
export const sectionNumber = (id: SectionId | 'contact') =>
  String(id === 'contact' ? visibleSections.length + 1 : visibleSections.indexOf(id) + 1).padStart(2, '0');
export const navItems = content.nav.items.filter((i) => visibleSections.includes(i.section));
export const pad = (n: number) => String(n).padStart(2, '0');
export const stripProtocol = (url: string) => url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');
