import { motion } from 'framer-motion';

const StatCard = ({ title, value, change, isPositive = true, iconPath, subtitle }) => (
  <motion.div
    whileHover={{ y: -2 }}
    transition={{ duration: 0.2 }}
    className="relative overflow-hidden bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-sm flex flex-col justify-between group"
  >
    <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-amber-400/10 rounded-full blur-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    <div className="flex items-center justify-between gap-3 mb-5">
      <span className="text-[10px] font-semibold tracking-[0.18em] text-slate-500 uppercase">{title}</span>
      {iconPath && (
        <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-[#B45309] shrink-0">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeWidth={1.6} d={iconPath} /></svg>
        </div>
      )}
    </div>
    <div className="flex flex-wrap items-end justify-between gap-2">
      <h3 className="text-2xl sm:text-3xl font-bold font-sans text-slate-800 tracking-tight">{value}</h3>
      {change && (
        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${isPositive ? 'bg-amber-50 text-[#B45309] border-amber-100' : 'bg-rose-50 text-rose-700 border-rose-100'}`}>
          {isPositive ? '↑' : '↓'} {change}
        </span>
      )}
    </div>
    {subtitle && <p className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">{subtitle}</p>}
  </motion.div>
);

export default StatCard;
