import React from 'react';
import { motion } from 'framer-motion';

export default function PersonSummary({ debts }) {
  const pending = debts.filter(d => d.status === 'pending');

  const personMap = {};
  pending.forEach(d => {
    if (!personMap[d.person_name]) personMap[d.person_name] = 0;
    personMap[d.person_name] += d.direction === 'they_owe_me' ? d.amount : -d.amount;
  });

  const people = Object.entries(personMap)
    .sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))
    .slice(0, 6);

  if (people.length === 0) return null;

  return (
    <div className="bg-card rounded-2xl border border-border/60 p-5">
      <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-4">People Overview</h3>
      <div className="space-y-3">
        {people.map(([name, balance], i) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white ${
                balance >= 0 ? 'bg-[#5f7161]' : 'bg-[#a15c4d]'
              }`}>
                {name.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm font-medium">{name}</span>
            </div>
            <span className={`text-sm font-bold ${balance >= 0 ? 'text-[#4f6355]' : 'text-[#9a4f42]'}`}>
              {balance >= 0 ? '+' : '-'}${Math.abs(balance).toFixed(2)}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}