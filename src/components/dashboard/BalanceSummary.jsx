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
      iconBg: 'bg-[#5f7161]/10',
      iconColor: 'text-[#4f6355]',
      amountColor: 'text-[#4f6355]',
    },
    {
      label: 'You Owe',
      amount: iOwe,
      icon: TrendingDown,
      iconBg: 'bg-[#a15c4d]/10',
      iconColor: 'text-[#9a4f42]',
      amountColor: 'text-[#9a4f42]',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {cards.map((card, i) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="relative overflow-hidden rounded-2xl bg-card border border-border/60 p-5"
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