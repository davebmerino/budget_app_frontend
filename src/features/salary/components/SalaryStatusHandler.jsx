import MissingSalaryDialog from "./MissingSalaryDialog";
import SetupSalaryScheduleDialog from "./SetupSalaryScheduleDialog";

export default function SalaryStatusHandler({
  status,
  onAddSalary,
  onSetupSchedule,
}) {
  if (!status) return null;

  if (!status.hasSchedule) {
    return (
      <SetupSalaryScheduleDialog
        open={true}
        onSetupSchedule={onSetupSchedule}
      />
    );
  }

  if (!status.hasSalary) {
    return (
      <MissingSalaryDialog
        open={true}
        onAddSalary={onAddSalary}
      />
    );
  }

  return null;
}