import React, { useState } from 'react';
import { localClient } from '@/api/localClient';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import BalanceSummary from '@/components/dashboard/BalanceSummary';
import DebtList from '@/components/dashboard/DebtList';
import PersonSummary from '@/components/dashboard/PersonSummary';
import AddDebtDialog from '@/components/dashboard/AddDebtDialog';

export default function Dashboard() {
  const [showAdd, setShowAdd] = useState(false);
  const queryClient = useQueryClient();

  const { data: debts = [], isLoading } = useQuery({
    queryKey: ['debts'],
    queryFn: () => localClient.entities.Debt.list('-created_date'),
  });

  const createDebt = useMutation({
    mutationFn: async (data) => {
      const debt = await localClient.entities.Debt.create(data);
      await localClient.entities.HistoryLog.create({
        debt_id: debt.id,
        action: 'created',
        person_name: data.person_name,
        amount: data.amount,
        direction: data.direction,
        details: data.reason || '',
      });
      return debt;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['debts'] });
      queryClient.invalidateQueries({ queryKey: ['history'] });
      setShowAdd(false);
    },
  });

  const settleDebt = useMutation({
    mutationFn: async (debt) => {
      await localClient.entities.Debt.update(debt.id, {
        status: 'settled',
        settled_date: new Date().toISOString().split('T')[0],
      });
      await localClient.entities.HistoryLog.create({
        debt_id: debt.id,
        action: 'settled',
        person_name: debt.person_name,
        amount: debt.amount,
        direction: debt.direction,
        details: `Settled: ${debt.reason || 'No reason'}`,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['debts'] });
      queryClient.invalidateQueries({ queryKey: ['history'] });
    },
  });

  const deleteDebt = useMutation({
    mutationFn: async (debt) => {
      await localClient.entities.HistoryLog.create({
        debt_id: debt.id,
        action: 'deleted',
        person_name: debt.person_name,
        amount: debt.amount,
        direction: debt.direction,
        details: `Deleted: ${debt.reason || 'No reason'}`,
      });
      await localClient.entities.Debt.delete(debt.id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['debts'] });
      queryClient.invalidateQueries({ queryKey: ['history'] });
    },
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
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-end justify-between"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">Track and manage your debts</p>
        </div>
        <Button onClick={() => setShowAdd(true)} className="rounded-xl h-10 text-sm font-medium shadow-sm">
          <Plus className="w-4 h-4 mr-2" />
          Add Entry
        </Button>
      </motion.div>

      <BalanceSummary debts={debts} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <DebtList
            debts={debts}
            onSettle={(debt) => settleDebt.mutate(debt)}
            onDelete={(debt) => deleteDebt.mutate(debt)}
          />
        </div>
        <div className="hidden lg:block">
          <PersonSummary debts={debts} />
        </div>
      </div>

      <AddDebtDialog
        open={showAdd}
        onClose={() => setShowAdd(false)}
        onSubmit={(data) => createDebt.mutate(data)}
      />
    </div>
  );
}