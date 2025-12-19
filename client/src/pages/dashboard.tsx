import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, ArrowUpRight, ArrowDownLeft, Wallet, Users, ArrowRight, Receipt } from "lucide-react";
import { MOCK_BALANCES, MOCK_GROUPS, MOCK_EXPENSES, MOCK_USERS } from "@/lib/mock-data";
import { useLocation } from "wouter";
import { AddExpenseDialog } from "@/components/add-expense-dialog";
import { SettleUpDialog } from "@/components/settle-up-dialog";
import { useState } from "react";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const totalOwedToMe = MOCK_BALANCES.reduce((acc, curr) => acc + curr.amount, 0);
  const totalIOwe = 0;

  return (
    <AppShell>
      <div className="flex flex-col gap-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground mt-1">Welcome back, people owe you ₹{totalOwedToMe.toFixed(2)} in total.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setLocation('/groups')}>
              <Users className="mr-2 h-4 w-4" /> Create Group
            </Button>
            <AddExpenseDialog 
              group={{ 
                id: 0, 
                name: "Quick Expense", 
                created_by: 1, 
                members: [1, 2, 3, 4, 5], 
                created_at: new Date().toISOString(), 
                total_expenses: 0 
              }}
              trigger={
                <Button className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20">
                  <Plus className="mr-2 h-4 w-4" /> Add Expense
                </Button>
              }
            />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="relative overflow-hidden border-none bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-xl shadow-emerald-500/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Total Owed to You</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold font-display tracking-tight">₹{totalOwedToMe.toFixed(2)}</span>
              </div>
              <div className="mt-4 flex items-center text-sm opacity-90">
                <ArrowUpRight className="mr-1 h-4 w-4" />
                <span className="font-medium">+12% from last month</span>
              </div>
            </CardContent>
            <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
          </Card>

          <Card className="relative overflow-hidden border-none bg-white shadow-sm dark:bg-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total You Owe</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold font-display tracking-tight text-slate-900 dark:text-white">
                  ₹{totalIOwe.toFixed(2)}
                </span>
              </div>
              <div className="mt-4 flex items-center text-sm text-emerald-600">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 mr-2">
                  <ArrowDownLeft className="h-3 w-3" />
                </span>
                All settled up!
              </div>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden border-none bg-white shadow-sm dark:bg-card">
             <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Groups</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold font-display tracking-tight text-slate-900 dark:text-white">
                  {MOCK_GROUPS.length}
                </span>
              </div>
              <div className="mt-4 flex items-center text-sm text-muted-foreground">
                <Wallet className="mr-2 h-4 w-4" />
                <span>Active spending</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Content Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
          
          {/* Recent Activity - Takes up 4 columns */}
          <Card className="lg:col-span-4 border-none shadow-sm">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest expenses and settlements from your groups.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {MOCK_EXPENSES.map((expense) => {
                  const group = MOCK_GROUPS.find(g => g.id === expense.group_id);
                  const payer = MOCK_USERS.find(u => u.id === expense.paid_by);
                  
                  return (
                    <div key={expense.id} className="flex items-start justify-between group cursor-pointer hover:opacity-80 transition-opacity" onClick={() => setLocation(`/groups/${group?.id}`)}>
                      <div className="flex gap-4">
                        <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-muted transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                          <Receipt className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-medium leading-none">{expense.description}</p>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {payer?.username === 'you' ? 'You' : payer?.username} paid ₹{expense.amount.toFixed(2)}
                          </p>
                          <div className="mt-1 flex items-center gap-2">
                            <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold text-muted-foreground">
                              {group?.name}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {new Date(expense.created_at).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        {payer?.username === 'you' ? (
                          <div className="text-sm font-medium text-emerald-600">
                             +₹{(expense.amount / expense.participants.length * (expense.participants.length - 1)).toFixed(2)}
                             <div className="text-xs text-muted-foreground font-normal">you lent</div>
                          </div>
                        ) : (
                          <div className="text-sm font-medium text-rose-600">
                             -₹{(expense.amount / expense.participants.length).toFixed(2)}
                             <div className="text-xs text-muted-foreground font-normal">you owe</div>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Balance Breakdown - Takes up 3 columns */}
          <Card className="lg:col-span-3 border-none shadow-sm bg-muted/30">
            <CardHeader>
              <CardTitle>Who Owes You</CardTitle>
              <CardDescription>People you need to collect from.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {MOCK_BALANCES.map((balance, i) => {
                  const debtor = MOCK_USERS.find(u => u.id === balance.from_user);
                  return (
                    <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-background border shadow-xs transition-all hover:shadow-md">
                      <div className="flex items-center gap-3">
                        <img 
                          src={debtor?.avatar} 
                          alt={debtor?.username} 
                          className="h-10 w-10 rounded-full bg-gray-100"
                        />
                        <div>
                          <p className="text-sm font-medium leading-none capitalize">{debtor?.username}</p>
                          <p className="text-xs text-muted-foreground mt-1">owes you</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold text-emerald-600 font-display">
                          ₹{balance.amount.toFixed(2)}
                        </span>
                        <SettleUpDialog
                          trigger={
                            <Button variant="ghost" size="sm" className="h-6 w-full mt-1 text-[10px] uppercase tracking-wider text-muted-foreground hover:text-emerald-600">
                              Settle
                            </Button>
                          }
                        />
                      </div>
                    </div>
                  );
                })}
                
                <div className="pt-4 border-t">
                  <Button variant="ghost" className="w-full text-muted-foreground hover:text-foreground" onClick={() => setLocation('/friends')}>
                    View all friends <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </AppShell>
  );
}
