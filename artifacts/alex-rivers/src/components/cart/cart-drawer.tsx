import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingCart, Plus, Minus, Trash2, ArrowRight, BookOpen, Package } from "lucide-react";
import { useCart } from "@/context/cart-context";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, openCheckout, subtotal, itemCount } = useCart();

  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            onClick={closeCart}
          />

          <motion.div
            key="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-md z-[101] flex flex-col"
          >
            <div className="flex flex-col h-full bg-[#0d0d12] border-l border-white/10 shadow-2xl">
              <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center">
                    <ShoppingCart className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-bold text-white text-lg">Your Cart</h2>
                    <p className="text-xs text-gray-500">{itemCount} {itemCount === 1 ? "item" : "items"}</p>
                  </div>
                </div>
                <button
                  onClick={closeCart}
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-4">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full px-6 text-center">
                    <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                      <ShoppingCart className="w-9 h-9 text-gray-600" />
                    </div>
                    <h3 className="font-semibold text-white mb-1">Your cart is empty</h3>
                    <p className="text-sm text-gray-500 mb-6">Add a course or some merch to get started.</p>
                    <button
                      onClick={closeCart}
                      className="px-5 py-2.5 rounded-xl bg-primary/20 border border-primary/30 text-primary text-sm font-medium hover:bg-primary hover:text-black transition-all duration-200"
                    >
                      Browse the store
                    </button>
                  </div>
                ) : (
                  <ul className="px-4 space-y-3">
                    {items.map(item => (
                      <motion.li
                        key={`${item.id}-${item.option}`}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10"
                      >
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center shrink-0`}>
                          {item.type === "course"
                            ? <BookOpen className={`w-5 h-5 ${item.accent}`} />
                            : <Package className={`w-5 h-5 ${item.accent}`} />
                          }
                        </div>

                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-semibold text-white leading-snug line-clamp-2">{item.title}</h4>
                          {item.option && (
                            <span className="text-xs text-gray-500 font-mono">{item.option}</span>
                          )}
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-xl p-0.5">
                              <button
                                onClick={() => updateQuantity(`${item.id}-${item.option}`, item.quantity - 1)}
                                className="w-6 h-6 rounded-lg hover:bg-white/10 flex items-center justify-center transition-colors"
                              >
                                <Minus className="w-3 h-3 text-gray-400" />
                              </button>
                              <span className="text-sm font-mono text-white w-5 text-center">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(`${item.id}-${item.option}`, item.quantity + 1)}
                                className="w-6 h-6 rounded-lg hover:bg-white/10 flex items-center justify-center transition-colors"
                              >
                                <Plus className="w-3 h-3 text-gray-400" />
                              </button>
                            </div>
                            <span className="text-sm font-bold text-white">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => removeItem(`${item.id}-${item.option}`)}
                          className="self-start w-7 h-7 rounded-lg hover:bg-red-500/20 flex items-center justify-center transition-colors group/del"
                        >
                          <Trash2 className="w-3.5 h-3.5 text-gray-600 group-hover/del:text-red-400 transition-colors" />
                        </button>
                      </motion.li>
                    ))}
                  </ul>
                )}
              </div>

              {items.length > 0 && (
                <div className="border-t border-white/10 px-6 py-5 space-y-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-gray-400">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Tax (8%)</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-white font-bold text-base pt-2 border-t border-white/10">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={openCheckout}
                    className="w-full flex items-center justify-center gap-2 py-4 bg-primary text-black font-bold rounded-2xl hover:brightness-110 transition-all duration-200"
                  >
                    Proceed to Checkout
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>

                  <button
                    onClick={closeCart}
                    className="w-full text-center text-sm text-gray-500 hover:text-gray-300 transition-colors py-1"
                  >
                    Continue shopping
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
