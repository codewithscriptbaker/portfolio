import { motion } from "framer-motion";

import ScrollReveal, {
  fadeUpItem,
  scrollViewport,
  staggerContainer,
} from "@/animation/scroll-reveal";
import { SERVICES } from "@/data/services";

export default function HomeServices() {
  return (
    <section
      id="services"
      className="relative isolate z-10 scroll-mt-28 border-t border-border/60 bg-background px-6 py-16 sm:px-14 sm:py-20 md:px-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <h2 className="text-xl font-semibold text-accent sm:text-3xl">
            Services
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600 dark:text-zinc-300 sm:text-base">
            What CleanCraft designs, builds, and ships for teams that need
            reliable AI in production
          </p>
        </ScrollReveal>

        <motion.div
          className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2"
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
          variants={staggerContainer}
        >
          {SERVICES.map((service) => (
            <motion.article
              key={service.title}
              variants={fadeUpItem}
              className="rounded-xl border border-accent/20 bg-white p-6 dark:bg-zinc-900"
            >
              <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-base">
                {service.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {service.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="rounded-md border border-accent/20 bg-accent/5 px-2.5 py-1 text-xs font-medium text-accent sm:text-sm"
                  >
                    {outcome}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
