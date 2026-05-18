import Hero from "./Hero";
import MetricsSection from "./MetricsSection";
import CoursesSection from "./CoursesSection";
// removed unused imports
import ApproachSection from "./ApproachSection";
import WhyChooseUs from "./WhyChooseUs";
import Testimonials from "./Testimonials";
import VideoTestimonials from "./VideoTestimonials";
import BlogSection from "./Blogs";
import PartnersCarousel from "./PartnersCarousel";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <div className="flex-1">
        <Hero />
        <MetricsSection />
        <PartnersCarousel/>
        <CoursesSection />
        <ApproachSection />
        <WhyChooseUs />
        <Testimonials />
        <VideoTestimonials />
        <BlogSection />
      </div>
    </main>
  );
}
