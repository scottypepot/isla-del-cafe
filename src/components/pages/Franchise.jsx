import Footer from "../layout/Footer.jsx";
import FranchiseHero from "../franchise/FranchiseHero.jsx";
import FranchiseMarquee from "../franchise/FranchiseMarquee.jsx";
import FranchiseBenefits from "../franchise/FranchiseBenefits.jsx";
import FranchiseSteps from "../franchise/FranchiseSteps.jsx";
import FranchiseRequirements from "../franchise/FranchiseRequirements.jsx";
import FranchiseFaq from "../franchise/FranchiseFaq.jsx";
import FranchiseForm from "../franchise/FranchiseForm.jsx";
import FranchiseHeading from "../franchise/FranchiseHeading.jsx";
import FranchiseStickyCta from "../franchise/FranchiseStickyCta.jsx";
import Reveal from "../story/Reveal.jsx";

function Franchise() {
  return (
    <>
      <FranchiseHero />
      <FranchiseMarquee />
      <FranchiseBenefits />
      <FranchiseSteps />
      <FranchiseRequirements />
      <FranchiseFaq />

      <section
        id="inquiry"
        className="relative -mt-10 overflow-hidden rounded-t-[2.5rem] bg-isla-cream"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-24 h-96 w-96 rounded-full bg-isla-gold/15 blur-3xl"
        />
        <div className="relative mx-auto max-w-5xl px-6 pb-24 pt-24 sm:px-10 sm:pb-32 sm:pt-32">
          <Reveal className="mb-14">
            <FranchiseHeading
              eyebrow="Get Started"
              title="Send Your Inquiry"
              align="center"
            />
          </Reveal>
          <Reveal delay={120}>
            <div className="grid overflow-hidden rounded-3xl border border-isla-black/10 bg-white shadow-2xl md:grid-cols-5">
              <FranchiseForm />
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
      <FranchiseStickyCta />
    </>
  );
}

export default Franchise;
