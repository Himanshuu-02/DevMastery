"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import CourseCard, { type Course } from "@/components/ui/CoursesCard";
import {
  SAVED_COURSES_EVENT,
  SAVED_COURSES_KEY,
} from "./CourseBookmarkButton";

export default function SavedCourses() {
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    function loadSavedCourses() {
      try {
        const savedCourses = localStorage.getItem(SAVED_COURSES_KEY);
        setCourses(savedCourses ? (JSON.parse(savedCourses) as Course[]) : []);
      } catch {
        setCourses([]);
      }
    }

    loadSavedCourses();
    window.addEventListener(SAVED_COURSES_EVENT, loadSavedCourses);
    window.addEventListener("storage", loadSavedCourses);

    return () => {
      window.removeEventListener(SAVED_COURSES_EVENT, loadSavedCourses);
      window.removeEventListener("storage", loadSavedCourses);
    };
  }, []);

  return (
    <main className="min-h-[70vh] bg-gray-50 px-6 py-14 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">Your collection</p>
          <h1 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">Saved Courses</h1>
          <p className="mt-3 max-w-2xl text-gray-600">
            Keep the courses you are interested in close by and come back to them whenever you are ready.
          </p>
        </div>

        {courses.length > 0 ? (
          <>
            <p className="mb-6 text-sm text-gray-600" aria-live="polite">
              {courses.length} {courses.length === 1 ? "course" : "courses"} saved
            </p>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </>
        ) : (
          <section className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
              <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 4.75A1.75 1.75 0 0 1 6.75 3h10.5A1.75 1.75 0 0 1 19 4.75V21l-7-4-7 4V4.75Z" />
              </svg>
            </div>
            <h2 className="mt-5 text-xl font-semibold text-gray-900">No saved courses yet</h2>
            <p className="mx-auto mt-2 max-w-md text-gray-600">
              Browse the catalog and tap the bookmark icon on any course you want to revisit.
            </p>
            <Link href="/catalog" className="mt-6 inline-flex rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700">
              Explore courses
            </Link>
          </section>
        )}
      </div>
    </main>
  );
}
