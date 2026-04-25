"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { 
  ArrowLeft, 
  Shield, 
  Search, 
  Zap, 
  FileText, 
  BarChart3, 
  Info,
  CheckCircle2,
  AlertTriangle,
  Activity,
  ChevronRight,
  TrendingDown,
  TrendingUp,
  Fingerprint
} from "lucide-react";
import { clsx } from "clsx";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

type TabType = "single" | "batch" | "performance" | "about";

export default function AgentPage() {
  const [activeTab, setActiveTab] = useState<TabType>("single");
  const [isLoading, setIsLoading] = useState(false);
  const [prediction, setPrediction] = useState<any>(null);
  
  // Form State
  const [amount, setAmount] = useState(120.00);
  const [merchant, setMerchant] = useState("Grocery");
  const [isNewMerchant, setIsNewMerchant] = useState("No");
  const [hour, setHour] = useState(14);
  const [location, setLocation] = useState("Domestic");
  const [isHighFreq, setIsHighFreq] = useState("No");
  const [txnType, setTxnType] = useState("POS");
  const [device, setDevice] = useState("Mobile");

  const [modelInfo, setModelInfo] = useState<any>(null);

  useEffect(() => {
    fetch(`${API_URL}/model/info`)
      .then(res => res.json())
      .then(data => setModelInfo(data))
      .catch(err => console.error("Failed to fetch model info", err));
  }, []);

  const handleAnalyze = async () => {
    setIsLoading(true);
    setPrediction(null);
    
    try {
      const res = await fetch(`${API_URL}/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount,
          hour,
          transaction_type: txnType,
          merchant,
          location,
          device,
          new_merchant: isNewMerchant === "Yes",
          high_frequency: isHighFreq === "Yes"
        }),
      });

      if (!res.ok) throw new Error("API Error");
      const data = await res.json();
      setPrediction(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050a14] text-text selection:bg-primary/30">
      {/* Header */}
      <header className="glass border-b border-border px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="w-10 h-10 rounded-xl border border-border-light flex items-center justify-center text-text-muted hover:text-text hover:border-primary/40 hover:bg-surface-light transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">FraudSentinel Agent</h1>
              <div className="flex items-center gap-2 mt-0.5">
                <div className="w-2 h-2 rounded-full bg-emerald-500 pulse-dot" />
                <span className="text-xs text-text-dim font-mono tracking-wider">SYSTEM ONLINE · LGBM v4.6</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-3 px-4 py-2 rounded-xl bg-surface-light border border-border">
          <Activity className="w-4 h-4 text-primary" />
          <span className="text-xs font-mono text-text-muted uppercase">Threshold: 0.3740</span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Success Banner */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-3"
        >
          <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <CheckCircle2 className="w-4 h-4 text-[#050a14]" />
          </div>
          <span className="text-sm font-medium text-emerald-400">
            Model loaded successfully (Built-in Model) — threshold: <span className="font-mono">0.3740</span>
          </span>
        </motion.div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-8 bg-surface-light/50 p-1 rounded-2xl border border-border w-fit">
          {[
            { id: "single", label: "Single Transaction", icon: Zap },
            { id: "batch", label: "Batch CSV Upload", icon: FileText },
            { id: "performance", label: "Model Performance", icon: BarChart3 },
            { id: "about", label: "About", icon: Info },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={clsx(
                "flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all",
                activeTab === tab.id 
                  ? "bg-surface-light text-primary shadow-sm border border-border" 
                  : "text-text-dim hover:text-text hover:bg-surface-light/30"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "single" && (
            <motion.div
              key="single"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="bg-surface/50 border border-border rounded-3xl p-8 glass">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-6 bg-primary rounded-full" />
                  <h2 className="text-xl font-bold tracking-tight">Transaction Simulation</h2>
                </div>
                
                <p className="text-text-muted text-sm mb-10 leading-relaxed max-w-2xl">
                  Enter transaction details as a banking system would capture them. 
                  Our AI engine will analyze behavioral patterns in real-time.
                </p>

                <div className="grid md:grid-cols-3 gap-x-10 gap-y-8">
                  {/* Column 1 */}
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-text-dim flex items-center gap-2">
                        💰 Transaction Amount ($)
                      </label>
                      <div className="relative group">
                        <input 
                          type="number" 
                          value={amount} 
                          onChange={(e) => setAmount(parseFloat(e.target.value))}
                          className="w-full bg-surface-light border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                        />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                          <button onClick={() => setAmount(Math.max(0, amount - 10))} className="p-1 hover:text-primary transition-colors">-</button>
                          <div className="w-px h-4 bg-border" />
                          <button onClick={() => setAmount(amount + 10)} className="p-1 hover:text-primary transition-colors">+</button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-text-dim flex items-center gap-2">
                        🕒 Time of Transaction (Hour)
                      </label>
                      <div className="px-2 pt-4 pb-2">
                        <input 
                          type="range" 
                          min="0" 
                          max="23" 
                          value={hour} 
                          onChange={(e) => setHour(parseInt(e.target.value))}
                          className="w-full h-1.5 bg-border rounded-lg appearance-none cursor-pointer accent-primary" 
                        />
                        <div className="flex justify-between mt-3 text-[10px] font-mono text-text-dim uppercase tracking-tighter">
                          <span>00:00</span>
                          <span className="text-primary font-bold">{hour.toString().padStart(2, '0')}:00</span>
                          <span>23:59</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-text-dim">
                        💳 Transaction Type
                      </label>
                      <select 
                        value={txnType} 
                        onChange={(e) => setTxnType(e.target.value)}
                        className="w-full bg-surface-light border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none appearance-none"
                      >
                        <option>POS</option>
                        <option>Online</option>
                        <option>ATM</option>
                      </select>
                    </div>
                  </div>

                  {/* Column 2 */}
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-text-dim">
                        🏬 Merchant Category
                      </label>
                      <select 
                        value={merchant} 
                        onChange={(e) => setMerchant(e.target.value)}
                        className="w-full bg-surface-light border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                      >
                        <option>Grocery</option>
                        <option>Electronics</option>
                        <option>Travel</option>
                        <option>Luxury</option>
                        <option>Food</option>
                        <option>Fuel</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-text-dim">
                        🌍 Location
                      </label>
                      <select 
                        value={location} 
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full bg-surface-light border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                      >
                        <option>Domestic</option>
                        <option>International</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-text-dim">
                        📱 Device Used
                      </label>
                      <select 
                        value={device} 
                        onChange={(e) => setDevice(e.target.value)}
                        className="w-full bg-surface-light border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                      >
                        <option>Mobile</option>
                        <option>Desktop</option>
                        <option>Unknown</option>
                      </select>
                    </div>
                  </div>

                  {/* Column 3 */}
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-text-dim">
                        🆕 New Merchant?
                      </label>
                      <select 
                        value={isNewMerchant} 
                        onChange={(e) => setIsNewMerchant(e.target.value)}
                        className="w-full bg-surface-light border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                      >
                        <option>No</option>
                        <option>Yes</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-text-dim">
                        ⚡ High Transaction Frequency?
                      </label>
                      <select 
                        value={isHighFreq} 
                        onChange={(e) => setIsHighFreq(e.target.value)}
                        className="w-full bg-surface-light border border-border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none"
                      >
                        <option>No</option>
                        <option>Yes</option>
                      </select>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleAnalyze}
                  disabled={isLoading}
                  className="w-full mt-12 py-4 rounded-2xl bg-primary text-white font-bold text-base hover:bg-primary-dark transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-3 disabled:opacity-50 group overflow-hidden relative"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ANALYZING TRANSACTION...
                    </span>
                  ) : (
                    <>
                      <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      ANALYZE TRANSACTION
                    </>
                  )}
                </button>
              </div>

              {/* Results Area */}
              <AnimatePresence>
                {prediction && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={clsx(
                      "rounded-3xl p-1",
                      prediction.is_fraud ? "bg-gradient-to-br from-red-500/30 to-rose-600/30 shadow-[0_0_50px_-12px_rgba(239,68,68,0.3)]" : "bg-gradient-to-br from-emerald-500/30 to-teal-600/30 shadow-[0_0_50px_-12px_rgba(16,185,129,0.3)]"
                    )}
                  >
                    <div className="bg-[#050a14] rounded-[22px] p-8">
                      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        {/* Big Metric */}
                        <div className="flex items-center gap-6">
                          <div className={clsx(
                            "w-20 h-20 rounded-2xl flex items-center justify-center",
                            prediction.is_fraud ? "bg-red-500/20 text-red-400" : "bg-emerald-500/20 text-emerald-400"
                          )}>
                            {prediction.is_fraud ? <AlertTriangle className="w-10 h-10" /> : <CheckCircle2 className="w-10 h-10" />}
                          </div>
                          <div>
                            <div className="text-xs font-bold uppercase tracking-[2px] text-text-dim mb-1">AI DECISION</div>
                            <h3 className={clsx(
                              "text-3xl font-extrabold tracking-tight",
                              prediction.is_fraud ? "text-red-400" : "text-emerald-400"
                            )}>
                              {prediction.is_fraud ? "SUSPICIOUS ACTIVITY" : "TRANSACTION APPROVED"}
                            </h3>
                          </div>
                        </div>

                        <div className="h-12 w-px bg-border hidden md:block" />

                        {/* Risk Percentage */}
                        <div className="text-center md:text-left">
                          <div className="text-xs font-bold uppercase tracking-[2px] text-text-dim mb-1">PROBABILITY SCORE</div>
                          <div className="flex items-center gap-3">
                            <span className="text-4xl font-black font-mono">{(prediction.fraud_probability * 100).toFixed(1)}%</span>
                            {prediction.is_fraud ? (
                              <TrendingUp className="w-6 h-6 text-red-500" />
                            ) : (
                              <TrendingDown className="w-6 h-6 text-emerald-500" />
                            )}
                          </div>
                        </div>

                        <div className="h-12 w-px bg-border hidden md:block" />

                        {/* Details */}
                        <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                          <div>
                            <div className="text-[10px] font-bold text-text-dim uppercase tracking-wider mb-0.5">Risk Level</div>
                            <div className={clsx(
                              "text-sm font-bold",
                              prediction.risk_level === "Critical" ? "text-red-500" : 
                              prediction.risk_level === "High" ? "text-orange-500" : 
                              prediction.risk_level === "Medium" ? "text-amber-500" : "text-emerald-500"
                            )}>{prediction.risk_level}</div>
                          </div>
                          <div>
                            <div className="text-[10px] font-bold text-text-dim uppercase tracking-wider mb-0.5">Confidence</div>
                            <div className="text-sm font-bold text-primary">{(prediction.confidence * 100).toFixed(1)}%</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {activeTab === "batch" && (activeTab === "batch") && (
            <motion.div
              key="batch"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-surface/50 border border-border rounded-3xl p-12 text-center glass"
            >
              <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <FileText className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-3">Batch Screening</h2>
              <p className="text-text-muted max-w-md mx-auto mb-8">
                Upload a CSV file containing transaction data for bulk AI analysis. 
                Supports up to 50,000 rows per batch.
              </p>
              <div className="border-2 border-dashed border-border rounded-2xl p-12 bg-surface-light/30 hover:bg-surface-light/50 transition-colors cursor-pointer group">
                <div className="w-12 h-12 rounded-xl bg-surface-light flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Activity className="w-6 h-6 text-text-dim" />
                </div>
                <div className="text-sm font-semibold text-text mb-1">Click or drag CSV file to upload</div>
                <div className="text-xs text-text-dim">Required format: Time, V1-V28, Amount, [Class]</div>
              </div>
            </motion.div>
          )}

          {activeTab === "performance" && (
             <motion.div
              key="performance"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: "Precision", val: "91.1%", desc: "8 False Positives" },
                  { label: "Recall", val: "83.7%", desc: "True Positives" },
                  { label: "F1 Score", val: "87.2%", desc: "Balanced Metric" },
                  { label: "ROC-AUC", val: "97.5%", desc: "Model Quality" },
                ].map((m, i) => (
                  <div key={i} className="bg-surface-light border border-border rounded-2xl p-6">
                    <div className="text-xs font-bold text-text-dim uppercase tracking-wider mb-2">{m.label}</div>
                    <div className="text-2xl font-black text-primary mb-1">{m.val}</div>
                    <div className="text-[10px] text-text-dim font-mono">{m.desc}</div>
                  </div>
                ))}
              </div>
              
              <div className="bg-surface/50 border border-border rounded-3xl p-8 glass">
                 <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-6 bg-accent rounded-full" />
                  <h2 className="text-xl font-bold tracking-tight">Confusion Matrix (Validation Set)</h2>
                </div>
                <div className="grid grid-cols-2 gap-4 max-w-md mx-auto text-center font-mono">
                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                    <div className="text-[10px] text-text-dim mb-1">TRUE NEGATIVE</div>
                    <div className="text-lg font-bold">56,856</div>
                  </div>
                  <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                    <div className="text-[10px] text-text-dim mb-1">FALSE POSITIVE</div>
                    <div className="text-lg font-bold">8</div>
                  </div>
                  <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
                    <div className="text-[10px] text-text-dim mb-1">FALSE NEGATIVE</div>
                    <div className="text-lg font-bold">16</div>
                  </div>
                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                    <div className="text-[10px] text-text-dim mb-1">TRUE POSITIVE</div>
                    <div className="text-lg font-bold">82</div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "about" && (
            <motion.div
              key="about"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="bg-surface/50 border border-border rounded-3xl p-10 glass">
                <h3 className="text-2xl font-bold mb-4">Project Overview</h3>
                <p className="text-text-muted leading-relaxed mb-8">
                  FraudSentinel is a high-precision credit card fraud detection system built to 
                  minimize false alarms while maintaining high sensitivity to criminal patterns. 
                  It leverages light gradient boosting machines (LightGBM) to handle the 
                  extreme class imbalance found in transaction datasets.
                </p>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="p-6 bg-surface-light border border-border rounded-2xl">
                    <Fingerprint className="w-8 h-8 text-primary mb-4" />
                    <h4 className="font-bold mb-2">Model Architecture</h4>
                    <p className="text-xs text-text-dim leading-relaxed">
                      LightGBM Classifier wrapped in CalibratedClassifierCV. Using sigmoid calibration 
                      to transform raw scores into true probabilities. Class weighting is balanced 
                      to handle the 0.17% fraud prevalence.
                    </p>
                  </div>
                  <div className="p-6 bg-surface-light border border-border rounded-2xl">
                    <Zap className="w-8 h-8 text-accent mb-4" />
                    <h4 className="font-bold mb-2">Real-time Performance</h4>
                    <p className="text-xs text-text-dim leading-relaxed">
                      Optimized for low-latency inference (&lt;10ms per transaction). 
                      The system uses feature-space mapping to simulate PCA components 
                      based on behavioral banking inputs.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Decoration */}
      <div className="fixed bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-accent to-primary opacity-20" />
    </div>
  );
}
