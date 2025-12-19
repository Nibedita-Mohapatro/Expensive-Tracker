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
import { Check } from "lucide-react";
import { MOCK_USERS, MOCK_BALANCES } from "@/lib/mock-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface SettleUpDialogProps {
  groupMembers?: number[];
  trigger?: React.ReactNode;
}

export function SettleUpDialog({ groupMembers = [], trigger }: SettleUpDialogProps) {
  const [open, setOpen] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState<string>("");

  // Get balances for this group's members
  const relevantBalances = MOCK_BALANCES.filter(b => 
    groupMembers.length === 0 || groupMembers.includes(b.from_user)
  );

  const selectedBalance = selectedPerson ? relevantBalances.find(b => b.from_user.toString() === selectedPerson) : null;
  const debtor = selectedBalance ? MOCK_USERS.find(u => u.id === selectedBalance.from_user) : null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline">
            <Check className="mr-2 h-4 w-4" /> Settle Up
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Settle a payment</DialogTitle>
          <DialogDescription>
            Record a payment you received from someone
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-6 py-4">
          <div className="space-y-3">
            <Label className="text-base font-semibold">Who paid you?</Label>
            <Select value={selectedPerson} onValueChange={setSelectedPerson}>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Select a person..." />
              </SelectTrigger>
              <SelectContent>
                {relevantBalances.length === 0 ? (
                  <div className="p-2 text-sm text-muted-foreground">No outstanding balances</div>
                ) : (
                  relevantBalances.map((balance) => {
                    const person = MOCK_USERS.find(u => u.id === balance.from_user);
                    return (
                      <SelectItem key={balance.from_user} value={balance.from_user.toString()}>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={person?.avatar} />
                            <AvatarFallback>{person?.username[0]}</AvatarFallback>
                          </Avatar>
                          <span className="capitalize">{person?.username}</span>
                          <span className="text-muted-foreground text-xs ml-2">₹{balance.amount.toFixed(2)}</span>
                        </div>
                      </SelectItem>
                    );
                  })
                )}
              </SelectContent>
            </Select>
          </div>

          {selectedBalance && debtor && (
            <>
              <div className="rounded-lg border p-4 bg-muted/50">
                <p className="text-sm text-muted-foreground mb-2">Amount owed:</p>
                <div className="text-3xl font-bold font-display">₹{selectedBalance.amount.toFixed(2)}</div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="amount" className="text-base font-semibold">
                  Amount received
                </Label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-lg text-muted-foreground">₹</span>
                  <Input 
                    id="amount" 
                    type="number" 
                    placeholder={selectedBalance.amount.toFixed(2)} 
                    className="pl-8 h-12 text-lg" 
                    defaultValue={selectedBalance.amount.toFixed(2)}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="notes" className="text-base font-semibold">
                  Notes (optional)
                </Label>
                <Input 
                  id="notes" 
                  placeholder="e.g., Paid via UPI" 
                  className="h-10"
                />
              </div>
            </>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button 
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
            onClick={() => setOpen(false)}
            disabled={!selectedBalance}
          >
            <Check className="mr-2 h-4 w-4" /> Confirm Settlement
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
