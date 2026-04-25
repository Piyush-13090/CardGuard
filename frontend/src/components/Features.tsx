"use client";

import { motion } from "framer-motion";
import {
  Zap,
  ShieldCheck,
  BarChart3,
  Upload,
  Brain,
  Clock,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "LightGBM Engine",
    description:
      "Gradient boosted decision trees trained on 284,807 real European credit card transactions with calibrated probability output.",
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/20",
  },
  {
    icon: ShieldCheck,
    title: "91% Precision",
    description:
      "Only 8 false positives out of 56,864 legitimate transactions — 138× fewer false alarms than baseline models.",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/20",
  },
  {
    icon: Zap,
    title: "Real-Time Analysis",
    description:
      "Instant fraud scoring via a conversational AI agent. Describe a transaction in plain language and get results.",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/20",
  },
  {
    icon: BarChart3,
    title: "Calibrated Probabilities",
    description:
      "CalibratedClassifierCV with sigmoid method ensures probabilities accurately reflect real fraud likelihood.",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "border-violet-400/20",
  },
  {
    icon: Upload,
    title: "Batch Processing",
    description:
      "Upload CSV files with thousands of transactions for bulk screening. Download flagged results instantly.",
    color: "text-rose-400",
    bg: "bg-rose-400/10",
    border: "border-rose-400/20",
  },
  {
    icon: Clock,
    title: "Custom Threshold",
    description:
      "Optimized decision threshold at 0.374, tuned via Precision-Recall curve analysis for optimal fraud/false-alarm trade-off.",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/20",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-[3px] text-primary uppercase">
            Capabilities
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-4">
            Built for Production
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Every component is engineered for accuracy, speed, and reliability
            in real-world fraud detection scenarios.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={`group relative p-6 rounded-2xl border ${feature.border} bg-surface/50 hover:bg-surface-light/60 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg`}
            >
              <div
                className={`w-11 h-11 rounded-xl ${feature.bg} flex items-center justify-center mb-4`}
              >
                <feature.icon className={`w-5 h-5 ${feature.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-text mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-text-muted leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
