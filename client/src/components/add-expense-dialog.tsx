import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Receipt, Split } from "lucide-react";
import { MOCK_USERS } from "@/lib/mock-data";
import { Group } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface AddExpenseDialogProps {
  group: Group;
  trigger?: React.ReactNode;
}

export function AddExpenseDialog({ group, trigger }: AddExpenseDialogProps) {
  const [open, setOpen] = useState(false);
  const [splitType, setSplitType] = useState("equal");
  
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20">
            <Plus className="mr-2 h-4 w-4" /> Add Expense
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add an expense</DialogTitle>
          <DialogDescription>
            Add a new expense to <strong>{group.name}</strong>
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-6 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              Description
            </Label>
            <Input id="description" placeholder="e.g. Dinner at Mario's" className="col-span-3" />
          </div>
          
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="amount" className="text-right">
              Amount
            </Label>
            <div className="relative col-span-3">
              <span className="absolute left-3 top-2.5 text-muted-foreground">$</span>
              <Input id="amount" type="number" placeholder="0.00" className="pl-7" />
            </div>
          </div>

          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="paidBy" className="text-right">
              Paid by
            </Label>
            <Select defaultValue="1">
              <SelectTrigger className="col-span-3">
                <SelectValue placeholder="Select who paid" />
              </SelectTrigger>
              <SelectContent>
                {group.members.map((memberId: number) => {
                  const user = MOCK_USERS.find(u => u.id === memberId);
                  return (
                    <SelectItem key={memberId} value={memberId.toString()}>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-5 w-5">
                          <AvatarImage src={user?.avatar} />
                          <AvatarFallback>{user?.username[0]}</AvatarFallback>
                        </Avatar>
                        {user?.username === 'you' ? 'You' : user?.username}
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-4">
            <Label>Split Options</Label>
            <Tabs defaultValue="equal" onValueChange={setSplitType} className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="equal">Equal</TabsTrigger>
                <TabsTrigger value="exact">Exact</TabsTrigger>
                <TabsTrigger value="percent">%</TabsTrigger>
              </TabsList>
              
              <TabsContent value="equal" className="mt-4 space-y-2">
                <p className="text-xs text-muted-foreground mb-3">
                  Split equally between everyone selected.
                </p>
                {group.members.map((memberId: number) => {
                  const user = MOCK_USERS.find(u => u.id === memberId);
                  return (
                    <div key={memberId} className="flex items-center gap-2 rounded-md border p-2">
                      <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" />
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={user?.avatar} />
                        <AvatarFallback>{user?.username[0]}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium">{user?.username}</span>
                    </div>
                  );
                })}
              </TabsContent>
              
              <TabsContent value="exact" className="mt-4 space-y-2">
                 {group.members.map((memberId: number) => {
                  const user = MOCK_USERS.find(u => u.id === memberId);
                  return (
                    <div key={memberId} className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user?.avatar} />
                        <AvatarFallback>{user?.username[0]}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium flex-1">{user?.username}</span>
                      <div className="relative w-24">
                        <span className="absolute left-2 top-2 text-xs text-muted-foreground">$</span>
                        <Input className="h-8 pl-5" placeholder="0.00" />
                      </div>
                    </div>
                  );
                })}
              </TabsContent>

              <TabsContent value="percent" className="mt-4 space-y-2">
                 {group.members.map((memberId: number) => {
                  const user = MOCK_USERS.find(u => u.id === memberId);
                  return (
                    <div key={memberId} className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user?.avatar} />
                        <AvatarFallback>{user?.username[0]}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium flex-1">{user?.username}</span>
                      <div className="relative w-24">
                        <Input className="h-8 pr-6 text-right" placeholder="0" />
                        <span className="absolute right-2 top-2 text-xs text-muted-foreground">%</span>
                      </div>
                    </div>
                  );
                })}
              </TabsContent>
            </Tabs>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button type="submit" onClick={() => setOpen(false)}>Save Expense</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
