"use client";

import { useState, useEffect } from "react";
import CourseHero from "./CourseHero";
import WhatYouLearn from "./WhatYouLearn";
import CourseContent from "./CourseContent";

export interface CourseDetailData {
  id: string;
  title: string;
  description: string;
  slug: string;
  category: string;
  level: string;
  rating: number;
  students: number;
  duration: string;
  instructor: string;
  image: string;
  price: number;
  isFree: boolean;
  whatYouLearn: string[];
  sections: {
    id: string;
    title: string;
    totalDuration: string;
    lectures: { id: string; title: string; duration: string; type: string; isPreview?: boolean }[];
  }[];
}

type CourseSummary = Pick<CourseDetailData, "title" | "description" | "category" | "level" | "rating" | "students" | "duration" | "instructor" | "image">;

const COURSE_DETAILS: Record<string, CourseSummary> = {
  "html5-mastery-from-zero-to-hero": { title: "HTML5 Mastery: From Zero to Hero", description: "Build semantic, accessible, and search-friendly web pages from the ground up.", category: "HTML", level: "Beginner", rating: 4.8, students: 12500, duration: "4h 30m", instructor: "Sarah Jenkins", image: "/images/course-html.jpg" },
  "advanced-css-layouts-animations": { title: "Advanced CSS Layouts & Animations", description: "Master Flexbox, Grid, transitions, and animations for polished interfaces.", category: "CSS", level: "Intermediate", rating: 4.9, students: 8900, duration: "6h 15m", instructor: "Daniel Carter", image: "/images/course-css.jpg" },
  "javascript-the-hard-parts": { title: "JavaScript: The Hard Parts", description: "Understand closures, prototypes, asynchronous JavaScript, and the event loop.", category: "JavaScript", level: "Advanced", rating: 5.0, students: 5400, duration: "12h 00m", instructor: "Alex Morgan", image: "/images/course-js.jpg" },
  "react-19-complete-guide": { title: "React 19 Complete Guide", description: "Build modern applications with React, hooks, reusable components, and server features.", category: "React", level: "Intermediate", rating: 4.7, students: 15200, duration: "8h 45m", instructor: "Priya Sharma", image: "/images/course-react.jpg" },
  "nodejs-microservices-architecture": { title: "Node.js Microservices Architecture", description: "Explore service boundaries, API design, containers, and scalable backend systems.", category: "Node.js", level: "Advanced", rating: 4.9, students: 7800, duration: "10h 30m", instructor: "Michael Lee", image: "/images/course-node.jpg" },
  "nextjs-14-server-actions": { title: "Next.js 14 Server Actions", description: "Learn the App Router, server actions, data fetching, and modern Next.js patterns.", category: "Next.js", level: "Intermediate", rating: 4.8, students: 9300, duration: "7h 20m", instructor: "Emily Wilson", image: "/images/course-nextjs.jpg" },
  "modern-javascript-projects": { title: "Modern JavaScript Projects", description: "Build practical browser applications while learning modern JavaScript patterns.", category: "JavaScript", level: "Beginner", rating: 4.8, students: 6800, duration: "5h 40m", instructor: "Alex Morgan", image: "/images/course-js.jpg" },
  "typescript-for-react-developers": { title: "TypeScript for React Developers", description: "Add type safety to React applications with practical component and API examples.", category: "React", level: "Intermediate", rating: 4.9, students: 6100, duration: "6h 10m", instructor: "Priya Sharma", image: "/images/course-react.jpg" },
  "responsive-web-design-workshop": { title: "Responsive Web Design Workshop", description: "Create accessible layouts that work beautifully across phones, tablets, and desktops.", category: "CSS", level: "Beginner", rating: 4.7, students: 10200, duration: "3h 50m", instructor: "Daniel Carter", image: "/images/course-css.jpg" },
  "css-grid-build-real-layouts": { title: "CSS Grid: Build Real Layouts", description: "Practice modern CSS Grid techniques by creating common website layouts.", category: "CSS", level: "Intermediate", rating: 4.8, students: 4900, duration: "4h 20m", instructor: "Daniel Carter", image: "/images/course-css.jpg" },
  "javascript-async-programming": { title: "JavaScript Async Programming", description: "Work confidently with promises, async and await, fetch, and error handling.", category: "JavaScript", level: "Intermediate", rating: 4.9, students: 7200, duration: "5h 15m", instructor: "Alex Morgan", image: "/images/course-js.jpg" },
  "react-hooks-in-practice": { title: "React Hooks in Practice", description: "Understand state, effects, refs, and reusable custom hooks through examples.", category: "React", level: "Intermediate", rating: 4.8, students: 8300, duration: "6h 00m", instructor: "Priya Sharma", image: "/images/course-react.jpg" },
  "nextjs-app-router-workshop": { title: "Next.js App Router Workshop", description: "Build structured applications with layouts, nested routes, and server components.", category: "Next.js", level: "Intermediate", rating: 4.9, students: 5600, duration: "7h 30m", instructor: "Emily Wilson", image: "/images/course-nextjs.jpg" },
  "nodejs-rest-api-fundamentals": { title: "Node.js REST API Fundamentals", description: "Design clean REST endpoints, validate requests, and handle common API errors.", category: "Node.js", level: "Beginner", rating: 4.7, students: 9400, duration: "5h 25m", instructor: "Michael Lee", image: "/images/course-node.jpg" },
  "html-accessibility-essentials": { title: "HTML Accessibility Essentials", description: "Write semantic HTML and make web interfaces easier for everyone to use.", category: "HTML", level: "Beginner", rating: 4.8, students: 4300, duration: "2h 45m", instructor: "Sarah Jenkins", image: "/images/course-html.jpg" },
  "advanced-javascript-patterns": { title: "Advanced JavaScript Patterns", description: "Explore closures, prototypes, modules, and maintainable application patterns.", category: "JavaScript", level: "Advanced", rating: 4.9, students: 3900, duration: "8h 10m", instructor: "Alex Morgan", image: "/images/course-js.jpg" },
  "react-state-management": { title: "React State Management", description: "Choose and structure state for predictable, maintainable React applications.", category: "React", level: "Advanced", rating: 4.8, students: 3700, duration: "5h 55m", instructor: "Priya Sharma", image: "/images/course-react.jpg" },
  "nextjs-performance-essentials": { title: "Next.js Performance Essentials", description: "Improve loading performance with rendering strategies, images, and data fetching.", category: "Next.js", level: "Advanced", rating: 4.9, students: 3200, duration: "4h 50m", instructor: "Emily Wilson", image: "/images/course-nextjs.jpg" }
};

export default function CourseDetail({ slug }: { slug: string }) {
  const [course, setCourse] = useState<CourseDetailData | null>(null);

  useEffect(() => {
    const details = COURSE_DETAILS[slug];
    if (!details) {
      setCourse(null);
      return;
    }

    const courseData: CourseDetailData = {
      id: slug,
      slug,
      ...details,
      price: 0,
      isFree: true,
      whatYouLearn: [
        `Understand the core concepts of ${details.category} and when to use them.`,
        "Apply the concepts through practical, step-by-step examples.",
        "Build and organise a small project using readable code.",
        "Identify common mistakes and learn how to debug them."
      ],
      sections: [
        {
          id: "section-1",
          title: "Foundations and setup",
          totalDuration: "45m",
          lectures: [
            { id: "lecture-1", title: "Course introduction and setup", duration: "10:00", type: "video", isPreview: true },
            { id: "lecture-2", title: "Core concepts explained", duration: "20:00", type: "video" },
            { id: "lecture-3", title: "Knowledge check", duration: "15:00", type: "quiz" }
          ]
        },
        {
          id: "section-2",
          title: "Practical implementation",
          totalDuration: "60m",
          lectures: [
            { id: "lecture-4", title: "Build a practical example", duration: "25:00", type: "video" },
            { id: "lecture-5", title: "Improve and refactor your code", duration: "20:00", type: "video" },
            { id: "lecture-6", title: "Section practice quiz", duration: "15:00", type: "quiz" }
          ]
        }
      ]
    };

    setCourse(courseData);
  }, [slug]);

  if (!course) return <div className="py-20 text-center">Course details are not available yet.</div>;

  return (
    <main>
      <CourseHero course={course} />
      <WhatYouLearn outcomes={course.whatYouLearn} />
      <CourseContent sections={course.sections} />
    </main>
  );
}
