import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ServicesList } from "@/components/home/ServicesList";
import { Method } from "@/components/home/Method";
import { CtaBand } from "@/components/CtaBand";
import { QuoteScrub } from "@/components/QuoteScrub";
import { testimonials } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "AI Automation, Software, UX & SEO Services",
  description:
    "AI workflow automation, custom software, product and UX design, and SEO and digital marketing for growing companies in Boston and New York.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero art="services"
        kicker="AI automation, software, UX and SEO services"
        title="Four services. Less manual work, more of the right customers."
        lead="Most clients start with automation and add the rest only when it helps. Each service has a fixed first step, a clear deliverable and a price signal before you talk to us."
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }]}
      />
      <section className="section tone-light">
        <div className="container-x">
          <ServicesList />
        </div>
      </section>
      <Method title="How every engagement runs." />
      <QuoteScrub text={testimonials[0].text} name={testimonials[0].name} title={testimonials[0].title} />
      <CtaBand title="Not sure which one you need?" body="That’s what the Workflow Review is for. One call, one workflow, an honest recommendation." source="services" />
    </>
  );
}
