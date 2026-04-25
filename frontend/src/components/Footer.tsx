import { Shield } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-text">
            Fraud<span className="text-primary">Sentinel</span>
          </span>
        </div>

        <div className="flex items-center gap-6 text-sm text-text-dim">
          <Link href="/" className="hover:text-text transition-colors">
            Home
          </Link>
          <Link href="/agent" className="hover:text-text transition-colors">
            Agent
          </Link>
          <a
            href="https://www.kaggle.com/datasets/mlg-ulb/creditcardfraud"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-text transition-colors"
          >
            Dataset
          </a>
          <a
            href="https://lightgbm.readthedocs.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-text transition-colors"
          >
            LightGBM
          </a>
        </div>

        <div className="text-xs text-text-dim font-mono">
          Built with LightGBM + Next.js
        </div>
      </div>
    </footer>
  );
}
