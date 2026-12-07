import { cn } from "@/utils/cn";
import { DesktopSidebar } from "./DesktopSidebar";
import { MobileBottomNav } from "./MobileBottomNav";

import { Suspense } from "react";
import { Outlet, useNavigate } from "react-router";

import SalaryStatusHandler from "@/features/salary/components/SalaryStatusHandler";
import useGetCurrentSalaryStatus from "@/features/salary/hooks/useGetCurrentSalaryStatus";

export function AppShell({
  children,
  showBottomNav = true,
  showSidebar = true,
  nav = {},
  className,
  contentClassName,
}) {
  const navigate = useNavigate();

  const {
    data: salaryStatus,
    isLoading,
    isError,
    error,
  } = useGetCurrentSalaryStatus();

  return (
    <div className="min-h-screen bg-background text-foreground md:flex">
      {console.log("Current Salary Status:", salaryStatus)}
      {console.log("Salary Status:", salaryStatus)}
      {console.log("Salary Status Error:", error)}
      {showSidebar && <DesktopSidebar {...nav} />}

      <div
        className={cn(
          "flex min-h-screen w-full flex-col md:flex-1",
          className,
        )}>
        <div
          className={cn(
            "mx-auto flex w-full flex-1 flex-col",
            showBottomNav && "pb-24 md:pb-0",
            "md:max-w-4xl md:px-8 md:pt-8 lg:max-w-6xl",
            contentClassName,
          )}>
          {/* Salary Status Prompt */}
          {!isLoading && !isError && (
            <SalaryStatusHandler
              status={salaryStatus}
              onAddSalary={() => navigate("/salary/add")}
              onSetupSchedule={() => navigate("/settings")}
            />
          )}

          <Suspense fallback={<div>Loading...</div>}>
            <Outlet />
          </Suspense>
        </div>
      </div>

      {showBottomNav && <MobileBottomNav {...nav} />}
    </div>
  );
}
