import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { NewsletterModal } from "@/components/NewsletterModal";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

const linkClass = "text-primary font-semibold hover:text-foreground transition-colors";

const CSN_WILSON = "https://csnews.com/shark-energy-drink-swims-wilson-farms";
const CSN_COMINGS = "https://csnews.com/comings-and-goings-z";
const BR_LIKES = "https://www.buffalorising.com/2008/03/shark-likes-buffalo/";
const BR_TEETH = "https://www.buffalorising.com/2008/07/shark-has-teeth-in-buffalo/";
const JAYSKI_FITZ_SPONSOR = "https://www.jayski.com/2008/02/07/nationwide-deal-for-kenny-wallace-update-5/";
const JAYSKI_XPRESS = "https://www.jayski.com/2008/02/07/xpress-motorsports-announce-new-sponsors/";
const JAYSKI_CUTBACK = "https://www.jayski.com/2008/03/28/36-team-cutting-back-schedule-wallace-to-the-28-update-4/";

const sources = [
  { label: "Convenience Store News, \"Shark Energy Drink Swims to Wilson Farms,\" February 26, 2008", href: CSN_WILSON },
  { label: "Convenience Store News, \"Comings and Goings -- from A to Z,\" August 18, 2008", href: CSN_COMINGS },
  { label: "Buffalo Rising, \"SHARK Likes Buffalo,\" March 4, 2008", href: BR_LIKES },
  { label: "Buffalo Rising, \"Shark Has Teeth in Buffalo,\" July 20, 2008", href: BR_TEETH },
  { label: "Jayski, Fitz Motorsports and Kenny Wallace, February 7, 2008", href: JAYSKI_FITZ_SPONSOR },
  { label: "Jayski, Xpress Motorsports sponsors, February 7, 2008", href: JAYSKI_XPRESS },
  { label: "Jayski, #36 team schedule update, March 28, 2008", href: JAYSKI_CUTBACK },
];

const FromTheFounder = () => {
  const [newsletterOpen, setNewsletterOpen] = useState(false);

  useEffect(() => {
    document.title = "From the founder: Shark USA to Crazy Moe's | Crazy Moe's";
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header onNewsletterClick={() => setNewsletterOpen(true)} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="container relative z-10 py-16 md:py-24 text-center">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">
            From the founder
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }} className="text-4xl md:text-6xl font-black tracking-tight mt-4">
            From a Shark Energy Drink launch to <span className="text-gradient-orange">Crazy Moe's</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A journal entry on how Mohamed "Moe" Boukadida went from a Buffalo liquidation company to a 2008 beverage launch, and back to the warehouse floor.
          </motion.p>
        </div>
      </section>

      {/* Entry */}
      <section className="py-20">
        <div className="container">
          <motion.article
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="max-w-3xl mx-auto rounded-2xl border border-border bg-card p-8 md:p-12"
          >
            <div className="space-y-5 text-muted-foreground leading-relaxed">
              <motion.h2 variants={fadeUp} custom={0} className="text-2xl md:text-3xl font-black tracking-tight text-foreground">
                A buying trip
              </motion.h2>
              <motion.p variants={fadeUp} custom={1}>
                Before Crazy Moe's, Moe was president of Fortuna Enterprises, a liquidation company based in Buffalo. In February 2008,{" "}
                <a href={CSN_WILSON} target="_blank" rel="noopener noreferrer" className={linkClass}>Convenience Store News reported</a>{" "}
                that he had first found Shark Energy Drink overseas on a business trip more than a year earlier. "I'd never seen it in the U.S.," he told the Buffalo News, and he started working on becoming a distributor. He was then the owner of Shark USA, the U.S. distributor of the drink.
              </motion.p>

              <motion.h2 variants={fadeUp} custom={2} className="text-2xl md:text-3xl font-black tracking-tight text-foreground pt-4">
                Wilson Farms, February 2008
              </motion.h2>
              <motion.p variants={fadeUp} custom={3}>
                The same report described Wilson Farms as a 196-unit convenience chain in upstate New York and said the drink had started appearing in its stores in 8.4-ounce cans. Convenience Store News repeated the February start in its{" "}
                <a href={CSN_COMINGS} target="_blank" rel="noopener noreferrer" className={linkClass}>August 2008 roundup</a>.
                Moe told the Buffalo News he hoped to see the drink in other local retailers and wanted it to be the area's top-selling energy drink by its first anniversary.
              </motion.p>

              <motion.h2 variants={fadeUp} custom={4} className="text-2xl md:text-3xl font-black tracking-tight text-foreground pt-4">
                Buffalo as a test market
              </motion.h2>
              <motion.p variants={fadeUp} custom={5}>
                In a March 2008 interview with{" "}
                <a href={BR_LIKES} target="_blank" rel="noopener noreferrer" className={linkClass}>Buffalo Rising</a>,
                Moe said he had set up U.S. corporate headquarters in Buffalo. "The city will be our test market," he said. "If you can't succeed in your own backyard, then what's the point?" A July 2008{" "}
                <a href={BR_TEETH} target="_blank" rel="noopener noreferrer" className={linkClass}>Buffalo Rising profile</a>{" "}
                said he still maintained an electronics warehouse under the Fortuna name.
              </motion.p>

              <motion.h2 variants={fadeUp} custom={6} className="text-2xl md:text-3xl font-black tracking-tight text-foreground pt-4">
                On the racing circuit
              </motion.h2>
              <motion.p variants={fadeUp} custom={7}>
                Shark's 2008 marketing included two NASCAR programs. Jayski reported that{" "}
                <a href={JAYSKI_FITZ_SPONSOR} target="_blank" rel="noopener noreferrer" className={linkClass}>Shark Energy was primary sponsor</a>{" "}
                of Kenny Wallace's No. 36 Dodge with Fitz Motorsports in the Nationwide Series, and that Shark and Albertsons{" "}
                <a href={JAYSKI_XPRESS} target="_blank" rel="noopener noreferrer" className={linkClass}>sponsored Brian Scott's No. 16 truck</a>{" "}
                with Xpress Motorsports. By late March, the No. 36 team was{" "}
                <a href={JAYSKI_CUTBACK} target="_blank" rel="noopener noreferrer" className={linkClass}>scaled back after five races</a>.
                Team owner Armando Fitz said the sponsor money depended on distribution of the drink, and that Moe and his staff had attended many races and brought an on-site marketing group for sampling.
              </motion.p>

              <motion.h2 variants={fadeUp} custom={8} className="text-2xl md:text-3xl font-black tracking-tight text-foreground pt-4">
                Back on the warehouse floor
              </motion.h2>
              <motion.p variants={fadeUp} custom={9}>
                Moe is the former president of Shark USA. Today he runs Crazy Moe's, handling closeouts and open-box merchandise for Buffalo-area shoppers and wholesale buyers. The work is different from selling a drink, but the question is similar: can the customer tell exactly what is in front of them, and judge its value? Appliances, tools, electronics and furniture each call for a different inspection.
              </motion.p>
              <motion.p variants={fadeUp} custom={10}>
                More photographs from 2008 and the full press record are on Moe's professional site,{" "}
                <a href="https://mohamedboukadida.com" target="_blank" rel="noopener noreferrer" className={linkClass}>mohamedboukadida.com</a>.
              </motion.p>
            </div>
          </motion.article>
        </div>
      </section>

      {/* Sources */}
      <section className="py-20 relative">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">Sources</span>
            <h2 className="text-2xl font-black tracking-tight mt-2 mb-6">Read the original coverage</h2>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight">
              See what is on the floor <span className="text-gradient-orange">today.</span>
            </h2>
            <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
              <Link to="/shop">
                <Button className="rounded-full bg-primary text-primary-foreground font-bold px-7 py-6 text-base shadow-[0_0_40px_-8px_hsl(var(--primary)/0.5)] hover:shadow-[0_0_60px_-8px_hsl(var(--primary)/0.7)] transition-all duration-300 gap-2">
                  Browse inventory <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href="/founder/">
                <Button variant="outline" className="rounded-full border-border text-foreground hover:bg-secondary px-7 py-6 text-base">
                  Meet the founder
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <NewsletterModal open={newsletterOpen} onOpenChange={setNewsletterOpen} />
    </div>
  );
};

export default FromTheFounder;
