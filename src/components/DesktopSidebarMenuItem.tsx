import { MainNavigationIcons } from './MainNavigationIcons'

interface DesktopSidebarMenuItemProps {
  className?: string;
  counter?: boolean;
  status?: "Default" | "Active" | "Hover" | "Sub-default" | "Sub-hover" | "Sub-active";
}

export function DesktopSidebarMenuItem({ className, counter = false, status = "Default" }: DesktopSidebarMenuItemProps) {
  return (
    <div className={className || "bg-white border-l-3 border-solid border-white content-stretch flex gap-[12px] items-center px-[12px] py-[16px] relative w-[215px]"} data-node-id="396:2481">
      <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-node-id="396:2487">
        <MainNavigationIcons className="overflow-clip relative shrink-0 size-[20px]" status={false} />
        <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8f9baf] text-[14px] tracking-[-0.28px] whitespace-nowrap" data-node-id="396:2489">
          <p className="leading-[normal]">Dashboard</p>
        </div>
      </div>
      {counter && (
        <div className="bg-[#f51c2e] content-stretch flex items-center justify-center overflow-clip relative rounded-[15px] shrink-0 size-[15px]" data-name="counter" data-node-id="396:2493">
          <div className="flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-center text-white whitespace-nowrap" data-node-id="396:2494">
            <p className="leading-[14px]">4</p>
          </div>
        </div>
      )}
    </div>
  );
}
