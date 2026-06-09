import Hero from '../components/home/Hero';
import TrustBar from '../components/home/TrustBar';
import ProblemSolution from '../components/home/ProblemSolution';
import HowItWorks from '../components/home/HowItWorks';
import ServicesGrid from '../components/home/ServicesGrid';
import Testimonials from '../components/home/Testimonials';
import FaqPreview from '../components/home/FaqPreview';
import FinalCta from '../components/home/FinalCta';

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <TrustBar />
      <ProblemSolution />
      <HowItWorks />
      <ServicesGrid />
      <Testimonials />
      <FaqPreview />
      <FinalCta />
    </div>
  );
}
