import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function BalanceSummary({ debts }) {
  const pending = debts.filter(d => d.status === 'pending');
  const owedToMe = pending.filter(d => d.direction === 'they_owe_me').reduce((s, d) => s + d.amount, 0);
  const iOwe = pending.filter(d => d.direction === 'i_owe_them').reduce((s, d) => s + d.amount, 0);
  const cards = [
    {
      label: 'Owed to You',
      amount: owedToMe,
      icon: TrendingUp,
      gradient: 'from-emerald-500/10 to-emerald-500/5',
      iconBg: 'bg-emerald-500/15',
      iconColor: 'text-emerald-600',
      amountColor: 'text-emerald-700',
    },
    {
      label: 'You Owe',
      amount: iOwe,
      icon: TrendingDown,
      gradient: 'from-red-500/10 to-red-500/5',
      iconBg: 'bg-red-500/15',
      iconColor: 'text-red-600',
      amountColor: 'text-red-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((card, i) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${card.gradient} border border-border/50 p-5`}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1">{card.label}</p>
              <p className={`text-2xl sm:text-3xl font-bold ${card.amountColor} font-heading`}>
                {card.prefix || ''}{card.label === 'Net Balance' ? '' : '$'}{card.label === 'Net Balance' ? `$${card.amount.toFixed(2)}` : card.amount.toFixed(2)}
              </p>
            </div>
            <div className={`${card.iconBg} p-2.5 rounded-xl`}>
              <card.icon className={`w-5 h-5 ${card.iconColor}`} />
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            {pending.filter(d => card.label === 'Net Balance' ? true : card.label === 'Owed to You' ? d.direction === 'they_owe_me' : d.direction === 'i_owe_them').length} active {card.label === 'Net Balance' ? 'total' : 'entries'}
          </p>
        </motion.div>
      ))}
    </div>
  );
}