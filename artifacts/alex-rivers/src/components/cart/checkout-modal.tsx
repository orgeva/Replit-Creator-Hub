import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowLeft, ArrowRight, CreditCard, Lock, CheckCircle, ShoppingBag, BookOpen, Package, ChevronDown } from "lucide-react";
import { useCart } from "@/context/cart-context";

type Step = "review" | "shipping" | "payment" | "confirmation";

interface FormData {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  cardNumber: string;
  cardName: string;
  expiry: string;
  cvv: string;
}

const EMPTY_FORM: FormData = {
  email: "", firstName: "", lastName: "",
  address: "", city: "", state: "", zip: "", country: "United States",
  cardNumber: "", cardName: "", expiry: "", cvv: "",
};

function formatCard(value: string) {
  return value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
}
function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length >= 3) return digits.slice(0, 2) + "/" + digits.slice(2);
  return digits;
}

function StepDot({ step, current, label }: { step: number; current: number; label: string }) {
  const done = current > step;
  const active = current === step;
  return (
    <div className="flex flex-col items-center gap-1">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
        done ? "bg-primary text-black" : active ? "bg-primary/20 border-2 border-primary text-primary" : "bg-white/5 border border-white/10 text-gray-600"
      }`}>
        {done ? <CheckCircle className="w-4 h-4" /> : step}
      </div>
      <span className={`text-xs font-mono ${active ? "text-primary" : done ? "text-gray-400" : "text-gray-600"}`}>{label}</span>
    </div>
  );
}

const steps: Step[] = ["review", "shipping", "payment", "confirmation"];
const stepLabels = ["Review", "Shipping", "Payment", "Done"];

export function CheckoutModal() {
  const { items, isCheckoutOpen, closeCheckout, clearCart, subtotal } = useCart();
  const [step, setStep] = useState<Step>("review");
  const [form, setForm] = useState<FormData>(EMPTY_FORM);
  const [orderNum] = useState(() => `AR-${Math.random().toString(36).slice(2, 8).toUpperCase()}`);

  const tax = subtotal * 0.08;
  const shipping = items.some(i => i.type === "merch") ? 8.99 : 0;
  const total = subtotal + tax + shipping;

  const stepIndex = steps.indexOf(step);

  const update = (field: keyof FormData, value: string) => setForm(prev => ({ ...prev, [field]: value }));

  const goNext = () => {
    const next = steps[stepIndex + 1];
    if (next) setStep(next);
  };
  const goBack = () => {
    const prev = steps[stepIndex - 1];
    if (prev) setStep(prev);
  };

  const handlePlaceOrder = () => {
    setStep("confirmation");
    clearCart();
  };

  const handleClose = () => {
    closeCheckout();
    setTimeout(() => { setStep("review"); setForm(EMPTY_FORM); }, 400);
  };

  const inputCls = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-primary/60 focus:bg-white/8 transition-all duration-200";
  const labelCls = "block text-xs font-mono text-gray-400 mb-1.5 uppercase tracking-wide";

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <>
          <motion.div
            key="co-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-[110]"
            onClick={step === "confirmation" ? handleClose : undefined}
          />

          <motion.div
            key="co-modal"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 250 }}
            className="fixed inset-0 z-[111] flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="pointer-events-auto w-full max-w-2xl max-h-[90vh] flex flex-col bg-[#0d0d12] border border-white/10 rounded-3xl shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] overflow-hidden">

              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0">
                <div className="flex items-center gap-3">
                  {stepIndex > 0 && step !== "confirmation" && (
                    <button onClick={goBack} className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                      <ArrowLeft className="w-4 h-4 text-gray-400" />
                    </button>
                  )}
                  <h2 className="font-bold text-white text-lg">Checkout</h2>
                </div>
                <button onClick={handleClose} className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              </div>

              {step !== "confirmation" && (
                <div className="flex items-center justify-center gap-6 py-4 border-b border-white/10 shrink-0">
                  {steps.slice(0, 3).map((s, i) => (
                    <div key={s} className="flex items-center gap-3">
                      <StepDot step={i + 1} current={stepIndex + 1} label={stepLabels[i]} />
                      {i < 2 && <div className={`h-px w-12 transition-colors duration-300 ${stepIndex > i ? "bg-primary/60" : "bg-white/10"}`} />}
                    </div>
                  ))}
                </div>
              )}

              <div className="overflow-y-auto flex-1">
                <AnimatePresence mode="wait">
                  {step === "review" && (
                    <motion.div key="review" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }} className="p-6 space-y-4">
                      <h3 className="font-semibold text-white mb-4">Review your order</h3>

                      <ul className="space-y-3">
                        {items.map(item => (
                          <li key={`${item.id}-${item.option}`} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shrink-0`}>
                              {item.type === "course" ? <BookOpen className={`w-5 h-5 ${item.accent}`} /> : <Package className={`w-5 h-5 ${item.accent}`} />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-white line-clamp-1">{item.title}</p>
                              <p className="text-xs text-gray-500">{item.option ? item.option + " · " : ""}Qty {item.quantity}</p>
                            </div>
                            <span className="text-sm font-bold text-white shrink-0">${(item.price * item.quantity).toFixed(2)}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="rounded-2xl bg-white/3 border border-white/8 p-4 space-y-2 text-sm">
                        <div className="flex justify-between text-gray-400"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                        <div className="flex justify-between text-gray-400"><span>Tax (8%)</span><span>${tax.toFixed(2)}</span></div>
                        {shipping > 0 && <div className="flex justify-between text-gray-400"><span>Shipping</span><span>${shipping.toFixed(2)}</span></div>}
                        {shipping === 0 && <div className="flex justify-between text-primary text-xs"><span>Digital delivery</span><span>Free</span></div>}
                        <div className="flex justify-between text-white font-bold pt-2 border-t border-white/10 text-base"><span>Total</span><span>${total.toFixed(2)}</span></div>
                      </div>
                    </motion.div>
                  )}

                  {step === "shipping" && (
                    <motion.div key="shipping" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }} className="p-6 space-y-5">
                      <h3 className="font-semibold text-white mb-4">Contact & shipping info</h3>

                      <div>
                        <label className={labelCls}>Email address</label>
                        <input className={inputCls} type="email" placeholder="hello@you.com" value={form.email} onChange={e => update("email", e.target.value)} />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className={labelCls}>First name</label>
                          <input className={inputCls} placeholder="Alex" value={form.firstName} onChange={e => update("firstName", e.target.value)} />
                        </div>
                        <div>
                          <label className={labelCls}>Last name</label>
                          <input className={inputCls} placeholder="Rivers" value={form.lastName} onChange={e => update("lastName", e.target.value)} />
                        </div>
                      </div>

                      {items.some(i => i.type === "merch") && (
                        <>
                          <div>
                            <label className={labelCls}>Street address</label>
                            <input className={inputCls} placeholder="123 Creative Ave" value={form.address} onChange={e => update("address", e.target.value)} />
                          </div>
                          <div className="grid grid-cols-3 gap-3">
                            <div className="col-span-1">
                              <label className={labelCls}>City</label>
                              <input className={inputCls} placeholder="Brooklyn" value={form.city} onChange={e => update("city", e.target.value)} />
                            </div>
                            <div>
                              <label className={labelCls}>State</label>
                              <input className={inputCls} placeholder="NY" value={form.state} onChange={e => update("state", e.target.value)} />
                            </div>
                            <div>
                              <label className={labelCls}>ZIP</label>
                              <input className={inputCls} placeholder="11201" value={form.zip} onChange={e => update("zip", e.target.value)} />
                            </div>
                          </div>
                          <div>
                            <label className={labelCls}>Country</label>
                            <div className="relative">
                              <select
                                className={`${inputCls} appearance-none pr-10`}
                                value={form.country}
                                onChange={e => update("country", e.target.value)}
                              >
                                {["United States", "Canada", "United Kingdom", "Australia", "Germany", "France", "Other"].map(c => (
                                  <option key={c} value={c} className="bg-[#0d0d12]">{c}</option>
                                ))}
                              </select>
                              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                            </div>
                          </div>
                        </>
                      )}
                    </motion.div>
                  )}

                  {step === "payment" && (
                    <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }} className="p-6 space-y-5">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-white">Payment details</h3>
                        <div className="flex items-center gap-1.5 text-xs text-gray-500">
                          <Lock className="w-3.5 h-3.5 text-primary" />
                          <span>SSL encrypted</span>
                        </div>
                      </div>

                      <div>
                        <label className={labelCls}>Card number</label>
                        <div className="relative">
                          <input
                            className={`${inputCls} pr-12`}
                            placeholder="1234 5678 9012 3456"
                            value={form.cardNumber}
                            onChange={e => update("cardNumber", formatCard(e.target.value))}
                          />
                          <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                        </div>
                      </div>

                      <div>
                        <label className={labelCls}>Name on card</label>
                        <input className={inputCls} placeholder="Alex Rivers" value={form.cardName} onChange={e => update("cardName", e.target.value)} />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className={labelCls}>Expiry</label>
                          <input className={inputCls} placeholder="MM/YY" value={form.expiry} onChange={e => update("expiry", formatExpiry(e.target.value))} />
                        </div>
                        <div>
                          <label className={labelCls}>CVV</label>
                          <input className={inputCls} placeholder="123" maxLength={4} value={form.cvv} onChange={e => update("cvv", e.target.value.replace(/\D/g, "").slice(0, 4))} />
                        </div>
                      </div>

                      <div className="rounded-2xl bg-white/3 border border-white/8 p-4 text-sm">
                        <div className="flex justify-between text-white font-bold text-base">
                          <span>Total to charge</span>
                          <span className="text-primary">${total.toFixed(2)}</span>
                        </div>
                      </div>

                      <p className="text-xs text-gray-600 text-center leading-relaxed">
                        This is a demo — no real payment is processed. Your card details are not stored or transmitted.
                      </p>
                    </motion.div>
                  )}

                  {step === "confirmation" && (
                    <motion.div key="confirmation" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }} className="p-8 flex flex-col items-center text-center">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.1, type: "spring", bounce: 0.4 }}
                        className="w-20 h-20 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center mb-6"
                      >
                        <CheckCircle className="w-10 h-10 text-primary" />
                      </motion.div>

                      <h3 className="text-2xl font-bold text-white mb-2">Order confirmed!</h3>
                      <p className="text-gray-400 mb-1">Thanks for your purchase{form.firstName ? `, ${form.firstName}` : ""}.</p>
                      <p className="text-xs text-gray-600 font-mono mb-6">Order #{orderNum}</p>

                      <div className="w-full rounded-2xl bg-white/5 border border-white/10 p-5 text-left mb-6 space-y-2">
                        <p className="text-xs font-mono text-gray-500 uppercase tracking-wide mb-3">What happens next</p>
                        {items.some(i => i.type === "course") || true ? (
                          <div className="flex items-start gap-3 text-sm text-gray-300">
                            <BookOpen className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                            <span>A confirmation email with your course access links will arrive within 5 minutes{form.email ? ` at ${form.email}` : ""}.</span>
                          </div>
                        ) : null}
                        {items.some(i => i.type === "merch") && (
                          <div className="flex items-start gap-3 text-sm text-gray-300">
                            <ShoppingBag className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                            <span>Merch ships in 3–5 business days. A tracking number will be emailed once dispatched.</span>
                          </div>
                        )}
                      </div>

                      <button
                        onClick={handleClose}
                        className="w-full py-4 bg-primary text-black font-bold rounded-2xl hover:brightness-110 transition-all duration-200"
                      >
                        Back to site
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {step !== "confirmation" && (
                <div className="border-t border-white/10 px-6 py-4 shrink-0">
                  {step === "payment" ? (
                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handlePlaceOrder}
                      className="w-full flex items-center justify-center gap-2 py-4 bg-primary text-black font-bold rounded-2xl hover:brightness-110 transition-all duration-200"
                    >
                      <Lock className="w-4 h-4" />
                      Place order — ${total.toFixed(2)}
                    </motion.button>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={goNext}
                      className="w-full flex items-center justify-center gap-2 py-4 bg-primary text-black font-bold rounded-2xl hover:brightness-110 transition-all duration-200"
                    >
                      {step === "review" ? "Continue to shipping" : "Continue to payment"}
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
