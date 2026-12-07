import MissingSalaryDialog from "./MissingSalaryDialog";
import SetupSalaryScheduleDialog from "./SetupSalaryScheduleDialog";

export default function SalaryStatusHandler({
  status,
  onAddSalary,
  onSetupSchedule,
}) {
  if (!status) return null;

  // No salary schedule
  if (status.hasSchedule === false) {
    return (
      <SetupSalaryScheduleDialog
        open={true}
        onSetupSchedule={onSetupSchedule}
      />
    );
  }

  // Schedule exists but no salary for current period
  if (status.hasSchedule === true && status.hasSalary === false) {
    return <MissingSalaryDialog open={true} onAddSalary={onAddSalary} />;
  }

  return null;
}
