import { motion } from 'framer-motion';
import { EASE, SectionHeading } from './fx';

// Keep it general: no client names, screenshots or internal data.
const stories = [
  {
    title: "CTS: Scan and Rescan",
    problem: "Cheque batches must be scanned, entered and verified accurately before clearing.",
    fix: "Built Scan and Rescan modules with maker-checker rules.",
    result: "Smoother operations and better data accuracy.",
  },
  {
    title: "CTS: Large Cheque Grids",
    problem: "Users need to work through many cheques in a batch.",
    fix: "Built batch and cheque entry workflows with paginated cheque grids.",
    result: "Cheques are handled page by page in a clear workflow.",
  },
  {
    title: "AI Variant: Faster Pages",
    problem: "Page loading needed to be faster.",
    fix: "Improved data handling and optimised how the application loaded it.",
    result: "Lower average page load time.",
  },
  {
    title: "AI Variant: Reusable UI",
    problem: "Front-end work needed to be quicker and easier to maintain.",
    fix: "Created 7 reusable, responsive React components.",
    result: "Quicker front-end development.",
  },
  {
    title: "MediTrack: Faster Queries",
    problem: "Appointment workflows depend on quick and clean data access.",
    fix: "Used Spring Data JPA with MySQL and added backend validations.",
    result: "Faster database queries.",
  },
  {
    title: "PayTrack: Image Storage",
    problem: "Category images should not live inside the database.",
    fix: "Uploaded files to Amazon S3 under unique names and saved only the URL in MySQL.",
    result: "A light database, with images removed from S3 when a category is deleted.",
  },
];

export default function BehindTheScenes() {
  return (
    <section className="py-20">
      <SectionHeading kicker="Real work" title="Behind the Scenes" />
      <div className="gutter space-y-10">
        {stories.map((story) => (
          <div key={story.title}>
            <h3 className="mb-4 text-lg font-semibold text-bone">{story.title}</h3>
            <div className="grid gap-4 md:grid-cols-3">
              {[['The Problem', story.problem], ['The Fix', story.fix], ['The Result', story.result]].map(([label, text], i) => (
                <motion.article
                  key={label}
                  className="glass rounded-2xl p-6"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.15, ease: EASE }}
                >
                  <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-crimson-2">{`0${i + 1} · ${label}`}</p>
                  <p className="mt-3 text-base leading-relaxed text-bone/85">{text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
