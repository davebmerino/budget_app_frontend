import useGetCurrentSalaryStatus from "@/hooks/salary/useGetCurrentSalaryStatus";

export default function SalaryRequiredGuard({ children }) {
  const {
    data: status,
    isLoading,
    isError,
  } = useGetCurrentSalaryStatus();

  if (isLoading) {
    return (
      <div className="flex min-h-50 items-center justify-center">
        <p className="text-sm text-muted-foreground">
          Checking salary status...
        </p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-50 items-center justify-center">
        <p className="text-sm text-destructive">
          Unable to verify your current salary.
          Please try again.
        </p>
      </div>
    );
  }

  if (!status?.hasSchedule || !status?.hasSalary) {
    return null;
  }

  return children;
}