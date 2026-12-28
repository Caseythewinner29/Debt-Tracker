import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Plus, Check, Pencil, Trash2, Clock, Inbox } from 'lucide-react';
import { format } from 'date-fns';

const actionConfig = {
  created: { icon: Plus, label: 'Created', color: 'bg-primary/10 text-primary border-primary/20' },
  settled: { icon: Check, label: 'Settled', color: 'bg-[#5f7161]/10 text-[#4f6355] border-[#5f7161]/25' },
  edited: { icon: Pencil, label: 'Edited', color: 'bg-stone-500/10 text-stone-600 border-stone-400/30' },
  deleted: { icon: Trash2, label: 'Deleted', color: 'bg-[#a15c4d]/10 text-[#9a4f42] border-[#a15c4d]/25' },
};

export default function HistoryTimeline({ logs }) {
  if (!logs.length) {
    return (
      <div className="text-center py-16">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-muted/60 mb-4">
          <Inbox className="w-6 h-6 text-muted-foreground" />
        </div>
        <p className="text-foreground text-sm font-medium">No history yet</p>
        <p className="text-muted-foreground text-sm mt-1">Entries you create, settle, or delete will be logged here.</p>
      </div>
    );
  }

  // Group by date
  const grouped = {};
  logs.forEach(log => {
    const date = format(new Date(log.created_date), 'MMMM d, yyyy');
    if (!grouped[date]) grouped[date] = [];
    grouped[date].push(log);
  });

  return (
    <div className="space-y-8">
      <AnimatePresence>
        {Object.entries(grouped).map(([date, items]) => (
          <div key={date}>
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{date}</span>
              <div className="flex-1 h-px bg-border/60" />
            </div>
            <div className="space-y-2 ml-2">
              {items.map((log, i) => {
                const config = actionConfig[log.action] || actionConfig.created;
                const Icon = config.icon;
                return (
                  <motion.div
                    key={log.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-muted/40 transition-colors"
                  >
                    <div className={`shrink-0 p-1.5 rounded-lg ${config.color.split(' ')[0]}`}>
                      <Icon className={`w-3.5 h-3.5 ${config.color.split(' ')[1]}`} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-medium">{log.person_name}</span>
                        <Badge variant="secondary" className={`text-[10px] px-2 py-0 rounded-full ${config.color}`}>
                          {config.label}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        ${log.amount?.toFixed(2)} — {log.direction === 'they_owe_me' ? 'they owe you' : 'you owe them'}
                        {log.details && ` · ${log.details}`}
                      </p>
                      <p className="text-[10px] text-muted-foreground/60 mt-1">
                        {format(new Date(log.created_date), 'h:mm a')}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}