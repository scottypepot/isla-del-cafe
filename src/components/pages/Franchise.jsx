import Footer from "../layout/Footer.jsx";
import FranchiseHero from "../franchise/FranchiseHero.jsx";
import FranchiseIntro from "../franchise/FranchiseIntro.jsx";
import FranchiseBenefits from "../franchise/FranchiseBenefits.jsx";
import FranchiseSteps from "../franchise/FranchiseSteps.jsx";
import FranchiseRequirements from "../franchise/FranchiseRequirements.jsx";
import FranchiseFaq from "../franchise/FranchiseFaq.jsx";
import FranchiseForm from "../franchise/FranchiseForm.jsx";
import SectionHeading from "../story/SectionHeading.jsx";

function Franchise() {
  return (
    <>
      <FranchiseHero />
      <FranchiseIntro />
      <FranchiseBenefits />
      <FranchiseSteps />
      <FranchiseRequirements />
      <FranchiseFaq />

      <section id="inquiry" className="bg-isla-cream">
        <div className="max-w-5xl mx-auto px-6 md:px-10 py-16 md:py-24">
          <div className="mb-12">
            <SectionHeading eyebrow="Get Started" title="Send Your Inquiry" />
          </div>
          <div className="grid overflow-hidden rounded-xl border border-isla-black/10 shadow-xl md:grid-cols-5">
            <FranchiseForm />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Franchise;
