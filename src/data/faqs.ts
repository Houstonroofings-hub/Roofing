import { business } from "@/config/business";

export interface FAQItem {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: FAQItem[] = [
  {
    question: "Where do you carry out domestic roof repairs?",
    answer:
      "Our main focus is Mirfield, Liversedge, Heckmondwike, Gomersal, Cleckheaton, and Brighouse, alongside Leeds and surrounding West Yorkshire towns—handling everything from slipped slates and broken tiles to valley gutters, ridge mortar, and weathered lead flashing.",
  },
  {
    question: "Can I request a roofing quotation through WhatsApp?",
    answer:
      "Yes. Use the WhatsApp button on any page to send a pre-filled enquiry along with your postcode and safe ground-level photos of the issue so we can advise on next steps.",
  },
  {
    question: "Do you undertake complete roof replacements?",
    answer:
      "Yes. When a roof has reached the end of its working life, we carry out full strip-and-reslate or concrete/clay tile roof installations complete with breathable underlay, treated battens, and dry-fix ridge details.",
  },
  {
    question: "What should I do if my roof starts leaking?",
    answer:
      "Place containers under internal drips, move valuables away from the damp area, and avoid climbing onto wet roofs or ladders. Contact us by telephone or WhatsApp with safe ground-level photos so we can assess the urgency.",
  },
  {
    question: "Do you work on flat roofs?",
    answer:
      "Yes. We repair and replace residential flat roofs on rear extensions, garages, dormers, porches, and bay windows, advising clearly on suitable waterproof membrane systems.",
  },
  {
    question: "Which areas do you cover?",
    answer: `We concentrate primarily on Spen Valley, Calderdale, and surrounding West Yorkshire towns${
      business.serviceAreas.length > 0
        ? ` including ${business.serviceAreas.slice(0, 6).join(", ")}, plus Leeds and nearby areas`
        : ""
    }. View our Areas We Cover page for full details.`,
  },
];
