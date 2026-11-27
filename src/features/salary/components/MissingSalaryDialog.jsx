import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";
import { Wallet } from "lucide-react";

export default function MissingSalaryDialog({
  open,
  onAddSalary,
}) {
  return (
    <AlertDialog open={open}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
            <Wallet className="h-6 w-6" />
          </div>

          <AlertDialogTitle>
            Salary Not Added
          </AlertDialogTitle>

          <AlertDialogDescription>
            You haven't added your salary for the
            current pay period yet. Please add your
            salary before recording your expenses.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <Button onClick={onAddSalary}>
            Add Salary
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}