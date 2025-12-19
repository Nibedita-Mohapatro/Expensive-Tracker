import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Receipt, Calendar } from "lucide-react";
import { MOCK_EXPENSES, MOCK_GROUPS, MOCK_USERS } from "@/lib/mock-data";
import { useLocation } from "wouter";

export default function ActivityPage() {
  const [, setLocation] = useLocation();
  const sortedExpenses = [...MOCK_EXPENSES].sort((a, b) => 
    new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  return (
    <AppShell>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Recent Activity</h1>
          <p className="text-muted-foreground mt-1">A timeline of all expenses in your groups.</p>
        </div>

        <div className="relative space-y-8 pl-8 before:absolute before:left-3 before:top-2 before:h-full before:w-[1px] before:bg-border">
          {sortedExpenses.map((expense) => {
            const group = MOCK_GROUPS.find(g => g.id === expense.group_id);
            const payer = MOCK_USERS.find(u => u.id === expense.paid_by);
            const isPayer = payer?.username === 'you';
            
            return (
              <div key={expense.id} className="relative">
                <div className="absolute -left-[29px] top-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground ring-4 ring-background">
                  <Receipt className="h-3 w-3" />
                </div>
                
                <Card className="border-none shadow-sm hover:bg-muted/30 transition-colors cursor-pointer" onClick={() => setLocation(`/groups/${group?.id}`)}>
                  <CardContent className="p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold capitalize">{isPayer ? 'You' : payer?.username}</span>
                          <span className="text-muted-foreground">added</span>
                          <span className="font-semibold">"{expense.description}"</span>
                          <span className="text-muted-foreground">in</span>
                          <span className="font-medium text-primary">{group?.name}</span>
                        </div>
                        <div className="text-sm text-muted-foreground flex items-center gap-2">
                           <Calendar className="h-3 w-3" />
                           {new Date(expense.created_at).toLocaleString()}
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="font-bold text-lg">₹{expense.amount.toFixed(2)}</div>
                        <div className="text-sm text-muted-foreground">
                          {isPayer ? `You get back ₹${(expense.amount / expense.participants.length * (expense.participants.length - 1)).toFixed(2)}` : `You owe ₹${(expense.amount / expense.participants.length).toFixed(2)}`}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
