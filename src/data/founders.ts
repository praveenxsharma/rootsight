import type { Sculpture } from "@/components/stay22/TeamSculpture";

export interface Member {
  id: string;
  name: string;
  initials: string;
  photo?: string;
  role: string;
  description: string;
  linkedin: string;
  highlights?: { title: string; description: string; source: string; sourceLabel: string }[];
  shape: Sculpture;
  color: string;
}

export const team: Member[] = [
  {
    id: "sumit-vishnoi", name: "Sumit Vishnoi", initials: "SV", role: "Founder",
    photo: "/images/team/sumit-vishnoi-formal.jpg",
    description: "Leads RootSight’s security strategy and investigative partnerships. He studies cybersecurity at JECRC University.",
    linkedin: "https://www.linkedin.com/in/sumit-vishnoi-0b1a9132b/", shape: "orbit", color: "#ffd599",
  },
  {
    id: "kshitiz-sharma", name: "Kshitiz Sharma", initials: "KS", role: "Fin Ops, Automation and Backend",
    photo: "/images/team/kshitiz-sharma-formal.jpg",
    description: "Leads engineering and workflow automation at RootSight. Previously worked on backend systems at DevSora.",
    linkedin: "https://www.linkedin.com/in/kshitiz-sharma-6335b1357/", shape: "gears", color: "#ffb991",
    highlights: [
      {
        title: "Rajasthan Police · Cyber Crime Branch",
        description: "Interned on a financial fraud investigation initiative that helped investigators identify suspicious transaction patterns and relationships between accounts.",
        source: "https://www.linkedin.com/feed/update/urn:li:activity:7503122527465123841/",
        sourceLabel: "Kshitiz’s internship account",
      },
      {
        title: "PCube · Recurz Hackathon",
        description: "Co-built an adaptive learning platform that diagnoses knowledge gaps and uses a local language model to tailor lessons. The team placed third at Recurz.",
        source: "https://github.com/BYAUGUSTUS/PCube",
        sourceLabel: "PCube repository",
      },
    ],
  },
  {
    id: "vishwash-tank", name: "Vishwash Tank", initials: "VT", role: "System Design and Implementation",
    photo: "/images/team/vishwash-tank-formal.jpg",
    description: "Designs OSINT systems and private AI workflows, with a background in API and IoT security.",
    linkedin: "https://www.linkedin.com/in/vishwash-tank-89308b28b/", shape: "lattice", color: "#d8c1ff",
    highlights: [
      {
        title: "Rajasthan Police",
        description: "Worked with the Rajasthan Police Cyber Crime Branch team and completed cybersecurity training in industrial control systems.",
        source: "https://in.linkedin.com/in/vishwash-tank-89308b28b",
        sourceLabel: "Professional background",
      },
      {
        title: "API security guide",
        description: "Published a two-part beginner’s guide to APIs and security testing with Postman.",
        source: "https://www.linkedin.com/pulse/embarking-api-security-testing-beginners-guide-apis-utilizing-tank-o80sf?tl=en",
        sourceLabel: "Read the guide",
      },
    ],
  },
  {
    id: "praveen-sharma", name: "Praveen Sharma", initials: "PS", role: "Security Assessment and Red Team Operations",
    photo: "/images/team/praveen-sharma-formal.jpg",
    description: "Works on cloud security and on-premises infrastructure at RootSight.",
    linkedin: "https://www.linkedin.com/in/praveen-sharma-762b86314/", shape: "plates", color: "#a9def8",
    highlights: [
      {
        title: "Independent security research",
        description: "Conducts security research through Intigriti and has worked with the Rajasthan Police Cyber Crime Branch team.",
        source: "https://in.linkedin.com/in/praveen-sharma-762b86314",
        sourceLabel: "Professional background",
      },
      {
        title: "Embedded systems and Android",
        description: "Develops software for embedded devices and contributes to Android development using the Android Open Source Project (AOSP).",
        source: "https://in.linkedin.com/in/praveen-sharma-762b86314",
        sourceLabel: "Development focus",
      },
    ],
  },
  {
    id: "udit-chhipa", name: "Udit Chhipa", initials: "UC", role: "Malware Researcher & Developer",
    photo: "/images/team/udit-chhipa-formal.jpg",
    description: "Builds analysis sandboxes at RootSight and studies computer science with a focus on cybersecurity at Jaipur National University.",
    highlights: [
      {
        title: "PHANTOM-INTEL",
        description: "Built a threat intelligence platform that brings together leak monitoring, threat mapping and analysis of attacker behaviour.",
        source: "https://www.linkedin.com/in/udit-chhipa-50a09430b/",
        sourceLabel: "Project background",
      },
      {
        title: "AI security research",
        description: "Studies how AI can help identify threats and how to make the systems running those models more resilient.",
        source: "https://www.linkedin.com/in/udit-chhipa-50a09430b/",
        sourceLabel: "Research interests",
      },
    ],
    linkedin: "https://www.linkedin.com/in/udit-chhipa-50a09430b/", shape: "wave", color: "#b6f2c9",
  },
];
