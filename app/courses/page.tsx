import CourseHero from "@/app/components/Courses/Coursehero";
import CourseFeatures from "@/app/components/Courses/Coursefeatures";
import CourseStructure from "@/app/components/Courses/Coursestructure";
import KeyFeatures from "@/app/components/Courses/Keyfeatures";
import EnrollCourse from "@/app/components/Courses/CourseEnroll";

// Register all valid slugs for static generation
export function generateStaticParams() {
  return [
    { slug: "full-stack-development" },
    { slug: "mastering-css" },
    { slug: "dev-ops-mastery" },
    { slug: "qa-automation" },
  ];
}

// Every slug renders the same components for now.
// When you need unique content, switch on `params.slug` here.
export default function CourseDetailPage() {
  return (
    <main>
      <CourseHero />
      <CourseFeatures />
      <CourseStructure />
      <KeyFeatures />
      <EnrollCourse />
    </main>
  );
}