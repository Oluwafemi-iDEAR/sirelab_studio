import { blockContent } from "./objects/blockContent";
import {
  ctaLink,
  memberLinks,
  pubLinks,
  resourceLink,
  socialLinks,
} from "./objects/links";

import { siteSettings } from "./documents/siteSettings";
import { aboutPage } from "./documents/aboutPage";
import { heroSlide, siteStat, student } from "./documents/homepage";
import { researchArea } from "./documents/researchArea";
import { publication } from "./documents/publication";
import { event } from "./documents/event";
import { faq, milestone, teamMember } from "./documents/people";
import { course, discipline, programContact } from "./documents/contact";
import { outstandingStudent } from "./documents/hallOfFame";
import { contactMessage, subscriber } from "./documents/submissions";

const objects = [
  blockContent,
  ctaLink,
  resourceLink,
  socialLinks,
  pubLinks,
  memberLinks,
];

const documents = [
  siteSettings,
  aboutPage,
  discipline,
  heroSlide,
  siteStat,
  student,
  researchArea,
  publication,
  event,
  teamMember,
  milestone,
  faq,
  programContact,
  course,
  outstandingStudent,
  contactMessage,
  subscriber,
];

export const schemaTypes = [...documents, ...objects];
