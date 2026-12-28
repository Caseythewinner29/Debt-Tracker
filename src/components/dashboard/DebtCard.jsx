import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Trash2, ArrowUpRight, ArrowDownLeft, Calendar } from 'lucide-react';
import { format } from 'date-fns';

export default function DebtCard({ debt, onSettle, onDelete, index }) {
  const isOwedToMe = debt.direction === 'they_owe_me';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ delay: index * 0.05 }}
      className={`group relative bg-card rounded-2xl border border-border/60 p-4 sm:p-5 hover:shadow-lg hover:shadow-black/5 transition-all duration-300 ${
        debt.status === 'settled' ? 'opacity-60' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          {/* Avatar */}
          <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white ${
            isOwedToMe ? 'bg-emerald-500' : 'bg-red-500'
          }`}>
            {debt.person_name?.charAt(0)?.toUpperCase()}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-foreground truncate">{debt.person_name}</h3>
              <Badge
                variant="secondary"
                className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                  isOwedToMe
                    ? 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20'
                    : 'bg-red-500/10 text-red-600 border-red-500/20'
                }`}
              >
                {isOwedToMe ? (
                  <><ArrowDownLeft className="w-3 h-3 mr-1" />owes you</>
                ) : (
                  <><ArrowUpRight className="w-3 h-3 mr-1" />you owe</>
                )}
              </Badge>
              {debt.status === 'settled' && (
                <Badge className="bg-primary/10 text-primary text-[10px] rounded-full px-2 py-0.5">Settled</Badge>
              )}
            </div>

            {debt.reason && (
              <p className="text-sm text-muted-foreground mt-1 truncate">{debt.reason}</p>
            )}

            {debt.due_date && debt.status === 'pending' && (
              <div className="flex items-center gap-1 mt-1.5 text-xs text-muted-foreground">
                <Calendar className="w-3 h-3" />
                Due {format(new Date(debt.due_date), 'MMM d, yyyy')}
              </div>
            )}
          </div>
        </div>

        <div className="text-right shrink-0">
          <p className={`text-lg sm:text-xl font-bold font-heading ${
            isOwedToMe ? 'text-emerald-600' : 'text-red-600'
          }`}>
            {isOwedToMe ? '+' : '-'}${debt.amount?.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Actions */}
      {debt.status === 'pending' && (
        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-border/50">
          <Button
            size="sm"
            onClick={() => onSettle(debt)}
            className="rounded-xl h-8 text-xs font-medium bg-emerald-500 hover:bg-emerald-600 text-white flex-1 sm:flex-none"
          >
            <Check className="w-3.5 h-3.5 mr-1.5" />
            Mark as Settled
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => onDelete(debt)}
            className="rounded-xl h-8 text-xs text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      )}
    </motion.div>
  );
}