import AboutSection from "./components/AboutSection";
import BlogSection from "./components/BlogSection";
import HeroSection from "./components/HeroSection";
import SignupSection from "./components/SignupSection";
import TestimonialsSection from "./components/TestimonialsSection";
import TrainingSection from "./components/TrainingSection";

export default function PageAccueil() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SignupSection />
      <BlogSection />
      <TrainingSection />
      <TestimonialsSection />
    </>
  );
}
