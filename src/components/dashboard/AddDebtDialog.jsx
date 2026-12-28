import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';

export default function AddDebtDialog({ open, onClose, onSubmit }) {
  const [form, setForm] = useState({
    person_name: '',
    amount: '',
    direction: 'they_owe_me',
    reason: '',
    due_date: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.person_name || !form.amount) return;
    onSubmit({ ...form, amount: parseFloat(form.amount) });
    setForm({ person_name: '', amount: '', direction: 'they_owe_me', reason: '', due_date: '' });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md rounded-2xl">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">Add New Entry</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-5 mt-2">
          {/* Direction Toggle */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-muted rounded-xl">
            <button
              type="button"
              onClick={() => setForm({ ...form, direction: 'they_owe_me' })}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                form.direction === 'they_owe_me'
                  ? 'bg-emerald-500 text-white shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <ArrowDownLeft className="w-4 h-4" />
              They Owe Me
            </button>
            <button
              type="button"
              onClick={() => setForm({ ...form, direction: 'i_owe_them' })}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                form.direction === 'i_owe_them'
                  ? 'bg-red-500 text-white shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <ArrowUpRight className="w-4 h-4" />
              I Owe Them
            </button>
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Person's Name</Label>
            <Input
              placeholder="e.g. John"
              value={form.person_name}
              onChange={(e) => setForm({ ...form, person_name: e.target.value })}
              className="rounded-xl h-11"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Amount ($)</Label>
            <Input
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className="rounded-xl h-11 text-lg font-semibold"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Reason (optional)</Label>
            <Textarea
              placeholder="e.g. Dinner last Friday"
              value={form.reason}
              onChange={(e) => setForm({ ...form, reason: e.target.value })}
              className="rounded-xl resize-none"
              rows={2}
            />
          </div>

          <div className="space-y-2">
            <Label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Due Date (optional)</Label>
            <Input
              type="date"
              value={form.due_date}
              onChange={(e) => setForm({ ...form, due_date: e.target.value })}
              className="rounded-xl h-11"
            />
          </div>

          <Button type="submit" className="w-full h-11 rounded-xl text-sm font-semibold">
            Add Entry
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}