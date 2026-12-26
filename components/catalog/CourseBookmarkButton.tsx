"use client";

import { useEffect, useState } from "react";
import type { Course } from "@/components/ui/CoursesCard";

export const SAVED_COURSES_KEY = "devmastery:saved-courses";
export const SAVED_COURSES_EVENT = "devmastery:saved-courses-updated";

function readSavedCourses(): Course[] {
  try {
    const savedCourses = localStorage.getItem(SAVED_COURSES_KEY);
    return savedCourses ? (JSON.parse(savedCourses) as Course[]) : [];
  } catch {
    return [];
  }
}

interface CourseBookmarkButtonProps {
  course: Course;
}

export default function CourseBookmarkButton({ course }: CourseBookmarkButtonProps) {
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const updateSavedState = () => {
      setIsSaved(readSavedCourses().some((savedCourse) => savedCourse.id === course.id));
    };

    updateSavedState();
    window.addEventListener(SAVED_COURSES_EVENT, updateSavedState);

    return () => window.removeEventListener(SAVED_COURSES_EVENT, updateSavedState);
  }, [course.id]);

  function toggleSavedCourse() {
    const savedCourses = readSavedCourses();
    const alreadySaved = savedCourses.some((savedCourse) => savedCourse.id === course.id);

    const updatedCourses = alreadySaved
      ? savedCourses.filter((savedCourse) => savedCourse.id !== course.id)
      : [...savedCourses, course];

    localStorage.setItem(SAVED_COURSES_KEY, JSON.stringify(updatedCourses));
    setIsSaved(!alreadySaved);
    window.dispatchEvent(new Event(SAVED_COURSES_EVENT));
  }

  return (
    <button
      type="button"
      onClick={toggleSavedCourse}
      aria-label={isSaved ? `Remove ${course.title} from saved courses` : `Save ${course.title}`}
      aria-pressed={isSaved}
      title={isSaved ? "Remove from saved courses" : "Save course"}
      className="absolute left-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-gray-700 shadow-md transition hover:scale-105 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
    >
      <svg
        className={`h-5 w-5 ${isSaved ? "fill-indigo-600 text-indigo-600" : "fill-none"}`}
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 4.75A1.75 1.75 0 0 1 6.75 3h10.5A1.75 1.75 0 0 1 19 4.75V21l-7-4-7 4V4.75Z" />
      </svg>
    </button>
  );
}
