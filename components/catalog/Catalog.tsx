"use client";

import { useState, useMemo } from "react";
import CatalogHeader from "./CatalogHeader";
import CatalogGrid from "./CatalogGrid";
import { Course } from "@/components/ui/CoursesCard";

// Mock Data (Move this to an API call later)
const ALL_COURSES: Course[] = [
  {
    id: "1",
    title: "HTML5 Mastery: From Zero to Hero",
    description: "The complete guide to building semantic, accessible, and SEO-friendly web structures.",
    level: "Beginner",
    rating: 4.8,
    duration: "4h 30m",
    students: 12500,
    image: "/images/course-html.jpg",
    category: "HTML",
    slug: "html5-mastery-from-zero-to-hero"
  },
  {
    id: "2",
    title: "Advanced CSS Layouts & Animations",
    description: "Master Flexbox, Grid, and complex animations to build stunning user interfaces.",
    level: "Intermediate",
    rating: 4.9,
    duration: "6h 15m",
    students: 8900,
    image: "/images/course-css.jpg",
    category: "CSS",
    slug: "advanced-css-layouts-animations"
  },
  {
    id: "3",
    title: "JavaScript: The Hard Parts",
    description: "Understand closures, prototypes, async/await, and the event loop deeply.",
    level: "Advanced",
    rating: 5.0,
    duration: "12h 00m",
    students: 5400,
    image: "/images/course-js.jpg",
    category: "JavaScript",
    slug: "javascript-the-hard-parts"
  },
  {
    id: "4",
    title: "React 19 Complete Guide",
    description: "Build modern web applications with React 19, hooks, and server components.",
    level: "Intermediate",
    rating: 4.7,
    duration: "8h 45m",
    students: 15200,
    image: "/images/course-react.jpg",
    category: "React",
    slug: "react-19-complete-guide"
  },
  {
    id: "5",
    title: "Node.js Microservices Architecture",
    description: "Design and build scalable microservices with Node.js, Docker, and Kubernetes.",
    level: "Advanced",
    rating: 4.9,
    duration: "10h 30m",
    students: 7800,
    image: "/images/course-node.jpg",
    category: "Node.js",
    slug: "nodejs-microservices-architecture"
  },
  {
    id: "6",
    title: "Next.js 14 Server Actions",
    description: "Master the latest Next.js features including server actions, app router, and more.",
    level: "Intermediate",
    rating: 4.8,
    duration: "7h 20m",
    students: 9300,
    image: "/images/course-nextjs.jpg",
    category: "Next.js",
    slug: "nextjs-14-server-actions"
  }
  ,
  {
    id: "7", title: "Modern JavaScript Projects", description: "Build practical browser applications while learning modern JavaScript patterns.", level: "Beginner", rating: 4.8, duration: "5h 40m", students: 6800, image: "/images/course-js.jpg", category: "JavaScript", slug: "modern-javascript-projects"
  },
  {
    id: "8", title: "TypeScript for React Developers", description: "Add type safety to React applications with practical component and API examples.", level: "Intermediate", rating: 4.9, duration: "6h 10m", students: 6100, image: "/images/course-react.jpg", category: "React", slug: "typescript-for-react-developers"
  },
  {
    id: "9", title: "Responsive Web Design Workshop", description: "Create accessible layouts that work beautifully across phones, tablets, and desktops.", level: "Beginner", rating: 4.7, duration: "3h 50m", students: 10200, image: "/images/course-css.jpg", category: "CSS", slug: "responsive-web-design-workshop"
  },
  {
    id: "10", title: "CSS Grid: Build Real Layouts", description: "Practice modern CSS Grid techniques by creating common website layouts.", level: "Intermediate", rating: 4.8, duration: "4h 20m", students: 4900, image: "/images/course-css.jpg", category: "CSS", slug: "css-grid-build-real-layouts"
  },
  {
    id: "11", title: "JavaScript Async Programming", description: "Work confidently with promises, async and await, fetch, and error handling.", level: "Intermediate", rating: 4.9, duration: "5h 15m", students: 7200, image: "/images/course-js.jpg", category: "JavaScript", slug: "javascript-async-programming"
  },
  {
    id: "12", title: "React Hooks in Practice", description: "Understand state, effects, refs, and reusable custom hooks through examples.", level: "Intermediate", rating: 4.8, duration: "6h 00m", students: 8300, image: "/images/course-react.jpg", category: "React", slug: "react-hooks-in-practice"
  },
  {
    id: "13", title: "Next.js App Router Workshop", description: "Build structured applications with layouts, nested routes, and server components.", level: "Intermediate", rating: 4.9, duration: "7h 30m", students: 5600, image: "/images/course-nextjs.jpg", category: "Next.js", slug: "nextjs-app-router-workshop"
  },
  {
    id: "14", title: "Node.js REST API Fundamentals", description: "Design clean REST endpoints, validate requests, and handle common API errors.", level: "Beginner", rating: 4.7, duration: "5h 25m", students: 9400, image: "/images/course-node.jpg", category: "Node.js", slug: "nodejs-rest-api-fundamentals"
  },
  {
    id: "15", title: "HTML Accessibility Essentials", description: "Write semantic HTML and make web interfaces easier for everyone to use.", level: "Beginner", rating: 4.8, duration: "2h 45m", students: 4300, image: "/images/course-html.jpg", category: "HTML", slug: "html-accessibility-essentials"
  },
  {
    id: "16", title: "Advanced JavaScript Patterns", description: "Explore closures, prototypes, modules, and maintainable application patterns.", level: "Advanced", rating: 4.9, duration: "8h 10m", students: 3900, image: "/images/course-js.jpg", category: "JavaScript", slug: "advanced-javascript-patterns"
  },
  {
    id: "17", title: "React State Management", description: "Choose and structure state for predictable, maintainable React applications.", level: "Advanced", rating: 4.8, duration: "5h 55m", students: 3700, image: "/images/course-react.jpg", category: "React", slug: "react-state-management"
  },
  {
    id: "18", title: "Next.js Performance Essentials", description: "Improve loading performance with rendering strategies, images, and data fetching.", level: "Advanced", rating: 4.9, duration: "4h 50m", students: 3200, image: "/images/course-nextjs.jpg", category: "Next.js", slug: "nextjs-performance-essentials"
  }
];

type CourseSortOption = "popular" | "rating" | "title";

export default function Catalog() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [sortOption, setSortOption] = useState<CourseSortOption>("popular");
  const [isLoading, setIsLoading] = useState(false);

  // Filter courses using the existing search, category, and level criteria.
  const filteredCourses = useMemo(() => {
    return ALL_COURSES.filter((course) => {
      const normalizedSearch = searchTerm.toLowerCase();
      const matchesSearch =
        course.title.toLowerCase().includes(normalizedSearch) ||
        course.description.toLowerCase().includes(normalizedSearch);
      const matchesCategory =
        selectedCategory === "All" || course.category === selectedCategory;
      const matchesLevel =
        selectedLevel === "All" || course.level === selectedLevel;

      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [searchTerm, selectedCategory, selectedLevel]);

  // Sort a copy so the original course list is never mutated.
  const sortedCourses = useMemo(() => {
    const courses = [...filteredCourses];

    switch (sortOption) {
      case "rating":
        return courses.sort((a, b) => b.rating - a.rating);
      case "title":
        return courses.sort((a, b) => a.title.localeCompare(b.title));
      case "popular":
      default:
        return courses.sort((a, b) => b.students - a.students);
    }
  }, [filteredCourses, sortOption]);

  // Handlers
  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 300); // Simulate API delay
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 300);
  };

  const handleLevelChange = (level: string) => {
    setSelectedLevel(level);
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 300);
  };

  return (
    <section className="bg-white">
      <CatalogHeader
        onSearch={handleSearch}
        onCategoryChange={handleCategoryChange}
        onLevelChange={handleLevelChange}
      />

      <div className="py-16 max-w-7xl mx-auto px-6 md:px-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-600" aria-live="polite">
            Showing <span className="font-semibold text-gray-900">{sortedCourses.length}</span>{" "}
            {sortedCourses.length === 1 ? "course" : "courses"}
          </p>

          <label className="flex items-center gap-3 text-sm font-medium text-gray-700">
            Sort by
            <select
              value={sortOption}
              onChange={(event) =>
                setSortOption(event.target.value as CourseSortOption)
              }
              className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            >
              <option value="popular">Most popular</option>
              <option value="rating">Highest rated</option>
              <option value="title">Course name (A–Z)</option>
            </select>
          </label>
        </div>

        <CatalogGrid courses={sortedCourses} isLoading={isLoading} />
      </div>
    </section>
  );
}
