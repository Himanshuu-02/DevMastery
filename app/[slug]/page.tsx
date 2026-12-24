import { notFound } from "next/navigation";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import InfoPage from "@/components/pages/InfoPage";
import AuthForm from "@/components/auth/AuthForm";

const pages = {
  paths: {
    eyebrow: "Learning paths",
    title: "A clearer path from beginner to job-ready.",
    description: "Follow structured learning journeys that connect the fundamentals, practical exercises, and projects developers use every day.",
    highlights: [
      { title: "Frontend foundations", description: "Build a strong base with HTML, CSS, JavaScript, responsive layouts, and accessibility." },
      { title: "Modern React developer", description: "Progress through components, hooks, state, routing, and production-ready React patterns." },
      { title: "Full-stack web development", description: "Connect frontend applications to APIs, databases, authentication concepts, and deployment." }
    ],
    ctaLabel: "Find your first course"
  },
  "success-stories": {
    eyebrow: "Learner stories",
    title: "Progress is built one project at a time.",
    description: "Explore the habits and practical milestones that help developers move from tutorials to building things with confidence.",
    highlights: [
      { title: "Learn by building", description: "Turn each new concept into a small project you can explain and improve." },
      { title: "Build a portfolio", description: "Collect focused projects that demonstrate problem-solving and real development skills." },
      { title: "Keep improving", description: "Use feedback, code reviews, and consistent practice to make steady progress." }
    ]
  },
  pricing: {
    eyebrow: "Simple pricing",
    title: "Start learning without the guesswork.",
    description: "Explore the available learning content and choose a pace that works for you. Course availability and pricing shown here are illustrative for this demo.",
    highlights: [
      { title: "Free learning", description: "Explore introductory lessons and learn the fundamentals at your own pace." },
      { title: "Guided practice", description: "Use structured topics and project ideas to turn lessons into practical skills." },
      { title: "Learn at your pace", description: "Browse the catalog whenever you are ready for your next topic." }
    ],
    ctaLabel: "Browse free courses"
  },
  blog: {
    eyebrow: "DevMastery blog",
    title: "Ideas, guides, and practical developer notes.",
    description: "A place for approachable explanations of modern web development, useful workflows, and lessons from building software.",
    highlights: [
      { title: "JavaScript essentials", description: "Understand asynchronous code, closures, arrays, objects, and the browser runtime." },
      { title: "React patterns", description: "Learn how to structure components, manage state, and keep interfaces maintainable." },
      { title: "Career and workflow", description: "Explore project planning, debugging habits, Git workflows, and portfolio building." }
    ]
  },
  mentorship: {
    eyebrow: "Mentorship",
    title: "Get unstuck and keep moving forward.",
    description: "Good feedback can make learning more focused. Use these mentoring principles to review your work and plan your next step.",
    highlights: [
      { title: "Set a clear goal", description: "Bring one specific question or project challenge to each mentoring conversation." },
      { title: "Review your code", description: "Discuss readability, trade-offs, debugging, and ways to simplify your implementation." },
      { title: "Make an action plan", description: "Leave with a small, practical next step you can complete and review." }
    ],
    ctaLabel: "Explore learning paths",
    ctaHref: "/paths"
  },
  contact: {
    eyebrow: "Contact",
    title: "We would love to hear from you.",
    description: "Have a question, spotted an issue, or want to share feedback about DevMastery? Reach out using the details below.",
    highlights: [
      { title: "General questions", description: "For platform questions, include the page you were using and what you were trying to do." },
      { title: "Course feedback", description: "Tell us which topic or lesson could be clearer and what would make it more useful." },
      { title: "Technical issues", description: "Share the browser, the page URL, and the steps that reproduce the issue. Never include passwords." }
    ],
    ctaLabel: "Browse the catalog"
  },
  privacy: {
    eyebrow: "Privacy",
    title: "Your information deserves careful handling.",
    description: "This demo project does not currently provide account services or send form data to a backend. The information below describes the intended privacy principles, not a complete legal privacy notice.",
    highlights: [
      { title: "Data minimisation", description: "A production service should collect only the information needed to provide its features." },
      { title: "Clear purpose", description: "Users should be told why information is collected and how it will be used." },
      { title: "User control", description: "A production service should provide clear ways to access, correct, or request deletion of personal data." }
    ]
  },
  terms: {
    eyebrow: "Terms of service",
    title: "A few principles for using DevMastery.",
    description: "This is an educational demo website. These placeholder notes are not a binding legal agreement and should be replaced with reviewed terms before a public launch.",
    highlights: [
      { title: "Use learning content responsibly", description: "Use course material for personal learning and respect the rights of content creators." },
      { title: "Keep accounts secure", description: "If account features are introduced, users should keep their credentials private and use the service lawfully." },
      { title: "Demo functionality", description: "Some pages and interactions use sample content and do not represent a live paid or account service." }
    ]
  }
} as const;

export default async function DynamicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  if (slug === "login" || slug === "signup") {
    return (
      <>
        <Header />
        <AuthForm mode={slug === "login" ? "login" : "signup"} />
        <Footer />
      </>
    );
  }

  const page = pages[slug as keyof typeof pages];
  if (!page) notFound();

  return (
    <>
      <Header />
      <InfoPage {...page} />
      <Footer />
    </>
  );
}
