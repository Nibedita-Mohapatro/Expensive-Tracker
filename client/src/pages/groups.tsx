import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { MOCK_GROUPS } from "@/lib/mock-data";
import { useLocation } from "wouter";

export default function GroupsPage() {
  const [, setLocation] = useLocation();

  return (
    <AppShell>
      <div className="flex flex-col gap-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">My Groups</h1>
            <p className="text-muted-foreground mt-1">Manage expenses with your friends and family.</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20">
            <Plus className="mr-2 h-4 w-4" /> Create New Group
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {MOCK_GROUPS.map((group) => (
            <Card 
              key={group.id} 
              className="group cursor-pointer overflow-hidden border-none shadow-md transition-all hover:-translate-y-1 hover:shadow-xl"
              onClick={() => setLocation(`/groups/${group.id}`)}
            >
              <div className="h-32 w-full overflow-hidden relative">
                <img 
                  src={group.image} 
                  alt={group.name} 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-display text-xl font-bold">{group.name}</h3>
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {group.members.slice(0, 3).map((memberId) => (
                      <div key={memberId} className="h-8 w-8 rounded-full border-2 border-white bg-gray-200">
                        <img 
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${memberId}`} 
                          alt="Member"
                          className="h-full w-full rounded-full" 
                        />
                      </div>
                    ))}
                    {group.members.length > 3 && (
                      <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gray-100 text-xs font-medium text-gray-500">
                        +{group.members.length - 3}
                      </div>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Total Expenses</p>
                    <p className="font-display font-bold text-lg">₹{group.total_expenses.toFixed(2)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          
          {/* Create Group Card */}
          <Card className="flex flex-col items-center justify-center border-dashed border-2 shadow-none hover:border-primary hover:bg-primary/5 cursor-pointer transition-colors h-[216px]">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
              <Plus className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-primary">Create a group</h3>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
