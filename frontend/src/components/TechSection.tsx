"use client";

import { motion } from "framer-motion";

const techStack = [
  { name: "Python", category: "Language" },
  { name: "LightGBM", category: "ML" },
  { name: "scikit-learn", category: "ML" },
  { name: "CalibratedClassifierCV", category: "Calibration" },
  { name: "Pandas", category: "Data" },
  { name: "NumPy", category: "Data" },
  { name: "FastAPI", category: "API" },
  { name: "Next.js", category: "Frontend" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Framer Motion", category: "Animation" },
];

const pipeline = [
  { step: "01", title: "Data Ingestion", desc: "284,807 transactions from Kaggle" },
  { step: "02", title: "Preprocessing", desc: "StandardScaler on all 30 features" },
  { step: "03", title: "Training", desc: "LightGBM with class_weight='balanced'" },
  { step: "04", title: "Calibration", desc: "CalibratedClassifierCV (sigmoid, 5-fold)" },
  { step: "05", title: "Threshold", desc: "Optimized at 0.374 via PR-curve analysis" },
  { step: "06", title: "Deployment", desc: "FastAPI + Next.js real-time inference" },
];

export default function TechSection() {
  return (
    <section id="tech" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-[3px] text-accent-light uppercase">
            Architecture
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-4">
            ML Pipeline & Tech Stack
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            End-to-end pipeline from raw data to real-time predictions.
          </p>
        </motion.div>

        {/* Pipeline steps */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-20"
        >
          {pipeline.map((p, i) => (
            <div
              key={i}
              className="relative p-4 rounded-xl border border-border bg-surface/50 text-center group hover:border-accent/40 transition-all"
            >
              <div className="text-xs font-mono text-accent-light mb-1">
                {p.step}
              </div>
              <div className="text-sm font-semibold text-text mb-1">
                {p.title}
              </div>
              <div className="text-xs text-text-dim leading-tight">
                {p.desc}
              </div>
              {i < pipeline.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 text-text-dim text-xs">
                  →
                </div>
              )}
            </div>
          ))}
        </motion.div>

        {/* Tech tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3"
        >
          {techStack.map((tech, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="px-4 py-2 rounded-full border border-border-light bg-surface-light/40 text-sm text-text-muted hover:text-text hover:border-primary/40 transition-all cursor-default"
            >
              <span className="text-text font-medium">{tech.name}</span>
              <span className="text-text-dim ml-1.5 text-xs">
                {tech.category}
              </span>
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
