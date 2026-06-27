"use client";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import HomepageCarousel from "@/components/homepage-carousel";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Homepage Carousel Section starting at top-0 (header overlays it) */}
      <div className="relative">
        <HomepageCarousel />
      </div>

      {/* Rest of the content */}
      <div className="bg-white relative" style={{ zIndex: 3 }}>
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
