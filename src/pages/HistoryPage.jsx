import React from 'react';
import { localClient } from '@/api/localClient';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import HistoryTimeline from '@/components/history/HistoryTimeline';

export default function HistoryPage() {
  const { data: logs = [], isLoading } = useQuery({
    queryKey: ['history'],
    queryFn: () => localClient.entities.HistoryLog.list('-created_date', 100),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-6 h-6 border-2 border-muted-foreground/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl sm:text-3xl font-heading font-bold tracking-tight">History</h1>
        <p className="text-sm text-muted-foreground mt-1">Complete log of all your transactions</p>
      </motion.div>

      <div className="bg-card rounded-2xl border border-border/60 p-5 sm:p-6">
        <HistoryTimeline logs={logs} />
      </div>
    </div>
  );
}