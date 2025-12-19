import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Check, Receipt } from "lucide-react";
import { MOCK_BALANCES, MOCK_USERS, MOCK_EXPENSES, MOCK_GROUPS } from "@/lib/mock-data";
import { useLocation } from "wouter";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { SettleUpDialog } from "@/components/settle-up-dialog";

export default function FriendsPage() {
  const [, setLocation] = useLocation();

  return (
    <AppShell>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Friends</h1>
          <p className="text-muted-foreground mt-1">Track balances with your friends across all groups.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {MOCK_BALANCES.map((balance, i) => {
            const friend = MOCK_USERS.find(u => u.id === balance.from_user);
            
            return (
              <Card key={i} className="overflow-hidden">
                <CardHeader className="bg-muted/50 pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-12 w-12 border-2 border-background">
                        <AvatarImage src={friend?.avatar} />
                        <AvatarFallback>{friend?.username[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg capitalize">{friend?.username}</CardTitle>
                        <CardDescription>{friend?.email}</CardDescription>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold font-display text-emerald-600">
                        ₹{balance.amount.toFixed(2)}
                      </div>
                      <div className="text-xs text-muted-foreground">owes you</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="mb-4">
                    <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Recent Shared Expenses</h4>
                    <div className="space-y-2">
                       {MOCK_EXPENSES
                        .filter(e => e.participants.includes(balance.from_user) && e.participants.includes(1))
                        .slice(0, 2)
                        .map(e => (
                          <div key={e.id} className="flex justify-between text-sm cursor-pointer hover:opacity-80" onClick={() => {
                            const group = MOCK_GROUPS.find(g => g.id === e.group_id);
                            setLocation(`/groups/${group?.id}`);
                          }}>
                            <span className="text-muted-foreground">{e.description}</span>
                            <span>₹{e.amount.toFixed(2)}</span>
                          </div>
                        ))
                       }
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      className="w-full" 
                      variant="outline"
                      onClick={() => setLocation('/activity')}
                    >
                      <Receipt className="mr-2 h-4 w-4" /> View Expenses
                    </Button>
                    <SettleUpDialog
                      trigger={
                        <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
                          <Check className="mr-2 h-4 w-4" /> Settle Up
                        </Button>
                      }
                    />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
