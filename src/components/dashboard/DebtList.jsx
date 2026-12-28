import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Search, Inbox } from 'lucide-react';
import DebtCard from './DebtCard';

export default function DebtList({ debts, onSettle, onDelete }) {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = debts
    .filter(d => {
      if (filter === 'owed_to_me') return d.direction === 'they_owe_me' && d.status === 'pending';
      if (filter === 'i_owe') return d.direction === 'i_owe_them' && d.status === 'pending';
      if (filter === 'settled') return d.status === 'settled';
      return d.status === 'pending';
    })
    .filter(d => d.person_name?.toLowerCase().includes(search.toLowerCase()) || d.reason?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
        <Tabs defaultValue="all" onValueChange={setFilter}>
          <TabsList className="bg-muted/60 rounded-xl p-1 h-auto">
            <TabsTrigger value="all" className="rounded-lg text-xs data-[state=active]:shadow-sm">Active</TabsTrigger>
            <TabsTrigger value="owed_to_me" className="rounded-lg text-xs data-[state=active]:shadow-sm">Owed to Me</TabsTrigger>
            <TabsTrigger value="i_owe" className="rounded-lg text-xs data-[state=active]:shadow-sm">I Owe</TabsTrigger>
            <TabsTrigger value="settled" className="rounded-lg text-xs data-[state=active]:shadow-sm">Settled</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="relative w-full sm:w-56">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 rounded-xl h-9 text-sm"
          />
        </div>
      </div>

      <div className="space-y-3">
        <AnimatePresence>
          {filtered.length > 0 ? (
            filtered.map((debt, i) => (
              <DebtCard
                key={debt.id}
                debt={debt}
                index={i}
                onSettle={onSettle}
                onDelete={onDelete}
              />
            ))
          ) : (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-muted/60 mb-4">
                <Inbox className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="text-foreground text-sm font-medium">No entries yet</p>
              <p className="text-muted-foreground text-sm mt-1">Add your first entry with the Add Entry button above.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}