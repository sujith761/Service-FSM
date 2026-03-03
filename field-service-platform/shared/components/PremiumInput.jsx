// ============================================================
// FSM Pro — Premium Input Component
// A high-end, animated glassmorphism input field
// ============================================================

import React from 'react';
import { motion } from 'framer-motion';

const PremiumInput = ({
    label,
    icon: Icon,
    error,
    type = "text",
    placeholder,
    value,
    onChange,
    required = false,
    ...props
}) => {
    return (
        <div className="premium-field-wrapper group">
            {label && (
                <label className="premium-label flex items-center gap-2">
                    {label}
                    {required && <span className="text-rose-500 text-xs">*</span>}
                </label>
            )}

            <div className="relative group/input">
                {Icon && (
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within/input:text-indigo-400 transition-colors duration-300">
                        <Icon size={18} strokeWidth={2.5} />
                    </div>
                )}

                <input
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className={`glass-input ${Icon ? 'pl-12' : 'px-6'} ${error ? 'border-rose-500/50 focus:ring-rose-500/10 focus:border-rose-500' : ''}`}
                    {...props}
                />

                {/* Dynamic Focus Border/Glow */}
                <motion.div
                    className="absolute inset-0 rounded-2xl pointer-events-none border border-indigo-500/0 group-focus-within/input:border-indigo-500/30 transition-all duration-500"
                    initial={false}
                    animate={{ opacity: 1 }}
                />
            </div>

            {error && (
                <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs font-medium text-rose-500 mt-1 ml-2"
                >
                    {error}
                </motion.p>
            )}
        </div>
    );
};

export default PremiumInput;
