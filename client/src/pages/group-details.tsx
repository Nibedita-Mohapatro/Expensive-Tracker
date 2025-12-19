import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Receipt, Calendar, ArrowLeft } from "lucide-react";
import { MOCK_GROUPS, MOCK_EXPENSES, MOCK_USERS } from "@/lib/mock-data";
import { useRoute, useLocation } from "wouter";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { AddExpenseDialog } from "@/components/add-expense-dialog";
import { SettleUpDialog } from "@/components/settle-up-dialog";
import NotFound from "@/pages/not-found";

export default function GroupDetailsPage() {
  const [, setLocation] = useLocation();
  const [match, params] = useRoute("/groups/:id");
  const id = params ? parseInt(params.id) : null;
  
  const group = MOCK_GROUPS.find(g => g.id === id);
  
  if (!group) return <NotFound />;

  const groupExpenses = MOCK_EXPENSES.filter(e => e.group_id === group.id).sort((a, b) => 
    new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  return (
    <AppShell>
      <div className="flex flex-col gap-8">
        {/* Navigation & Header */}
        <div>
          <Button variant="ghost" className="pl-0 text-muted-foreground hover:text-foreground mb-4" onClick={() => setLocation('/groups')}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to groups
          </Button>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 overflow-hidden rounded-lg shadow-sm">
                <img src={group.image} alt={group.name} className="h-full w-full object-cover" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight">{group.name}</h1>
                <div className="flex items-center text-sm text-muted-foreground mt-1">
                  <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-0.5 rounded-full font-medium mr-2">Active</span>
                  <span>Created {new Date(group.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3">
               <SettleUpDialog groupMembers={group.members} />
               <AddExpenseDialog group={group} />
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Expenses</h2>
              <div className="text-sm text-muted-foreground">
                Total: <span className="font-medium text-foreground">₹{group.total_expenses.toFixed(2)}</span>
              </div>
            </div>

            <div className="space-y-4">
              {groupExpenses.length === 0 ? (
                 <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed rounded-lg text-muted-foreground">
                   <Receipt className="h-12 w-12 mb-4 opacity-20" />
                   <p>No expenses yet.</p>
                   <AddExpenseDialog group={group} trigger={
                     <Button variant="link" className="mt-2">Add the first one</Button>
                   } />
                 </div>
              ) : (
                groupExpenses.map(expense => {
                  const payer = MOCK_USERS.find(u => u.id === expense.paid_by);
                  const isPayer = payer?.username === 'you';
                  
                  return (
                    <Card key={expense.id} className="border-none shadow-sm hover:bg-muted/30 transition-colors">
                      <CardContent className="p-4 flex items-center justify-between">
                         <div className="flex items-center gap-4">
                           <div className="flex h-12 w-12 flex-col items-center justify-center rounded-lg bg-muted text-xs font-medium text-muted-foreground border">
                             <span className="font-bold text-foreground">{new Date(expense.created_at).getDate()}</span>
                             <span className="text-[10px] uppercase">{new Date(expense.created_at).toLocaleString('default', { month: 'short' })}</span>
                           </div>
                           <div>
                             <p className="font-medium">{expense.description}</p>
                             <div className="flex items-center text-xs text-muted-foreground mt-0.5">
                               <span>{isPayer ? 'You' : payer?.username} paid ₹{expense.amount.toFixed(2)}</span>
                             </div>
                           </div>
                         </div>
                         
                         <div className="text-right">
                           <div className={`text-sm font-bold ${isPayer ? 'text-emerald-600' : 'text-rose-600'}`}>
                             {isPayer ? '+' : '-'}₹{isPayer 
                               ? (expense.amount / expense.participants.length * (expense.participants.length - 1)).toFixed(2)
                               : (expense.amount / expense.participants.length).toFixed(2)
                             }
                           </div>
                           <div className="text-xs text-muted-foreground">
                             {isPayer ? 'you lent' : 'you owe'}
                           </div>
                         </div>
                      </CardContent>
                    </Card>
                  )
                })
              )}
            </div>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-6">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-base">Group Members</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {group.members.map(memberId => {
                    const user = MOCK_USERS.find(u => u.id === memberId);
                    return (
                      <div key={memberId} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                           <Avatar>
                            <AvatarImage src={user?.avatar} />
                            <AvatarFallback>{user?.username[0]}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm font-medium">{user?.username}</span>
                        </div>
                        {user?.username === 'you' && (
                          <span className="text-xs bg-muted px-2 py-1 rounded text-muted-foreground">Me</span>
                        )}
                      </div>
                    );
                  })}
                  
                  <Button variant="outline" size="sm" className="w-full mt-2">
                    <Plus className="h-3 w-3 mr-2" /> Add Member
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-primary/5 border-none">
              <CardHeader>
                <CardTitle className="text-base text-primary">Your Balance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold font-display text-primary">+₹1500.00</div>
                <p className="text-xs text-primary/80 mt-1">You are owed in this group.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
