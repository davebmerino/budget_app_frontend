import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";
import { CalendarDays } from "lucide-react";

export default function SetupSalaryScheduleDialog({
  open,
  onSetupSchedule,
}) {
  return (
    <AlertDialog open={open}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-700">
            <CalendarDays className="h-6 w-6" />
          </div>

          <AlertDialogTitle>
            Set Up Your Salary Schedule
          </AlertDialogTitle>

          <AlertDialogDescription>
            Before you start tracking your expenses,
            you need to configure your salary cutoff
            dates. This helps us determine which
            salary period your expenses belong to.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <Button onClick={onSetupSchedule}>
            Set Up Schedule
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}