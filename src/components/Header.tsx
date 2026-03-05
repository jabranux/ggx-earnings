import React from 'react'
import { MainNavigationIcons } from './MainNavigationIcons'
import { RightDrawerIcons } from './RightDrawerIcons'
import { DesktopSidebarMenuItem } from './DesktopSidebarMenuItem'

const imgLine1 = "http://localhost:3845/assets/a76e2c1d83138f1bc5c443c19c91419f99568f47.svg";
const imgGogoXpressLogo = "http://localhost:3845/assets/47a4ddf43a34a3a9ac095a4dfc472e3348cc720e.svg";
const imgGeneralIcons = "http://localhost:3845/assets/c94fda2368509e3c7e01a0972c8f5ef10fc0716a.svg";
const imgChevronDown = "http://localhost:3845/assets/35db4df08810285fa6cdece0671e5de7f7a1b4fa.svg";
const imgNotifBell = "http://localhost:3845/assets/c9ea8cec2d3bfd1248d69602366ac4963bfa215d.svg";
const imgBell = "http://localhost:3845/assets/fa2984666ceae80a367ced151f9935f4020cae2a.svg";
const imgEllipse16 = "http://localhost:3845/assets/ff1f4e598df9f2ce46105c64dfa77a7081d40a8b.svg";
const imgChevronDown1 = "http://localhost:3845/assets/35db4df08810285fa6cdece0671e5de7f7a1b4fa.svg";

export function Header() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white content-stretch flex gap-[16px] items-center overflow-clip px-[16px] py-[20px] shadow-[0px_3px_10px_0px_rgba(133,166,191,0.05)] w-full h-[76px]" data-name="HeaderDesktop" data-node-id="433:2720">
      <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-center min-h-px min-w-px relative" data-name="Header Right" data-node-id="I433:2720;843:4530">
        <RightDrawerIcons className="overflow-clip relative shrink-0 size-[36px]" type="Times" />
        <div className="h-[32px] overflow-clip relative shrink-0 w-[96.561px]" data-name="gogo-xpress-logo" data-node-id="I433:2720;843:4494">
          <div className="absolute inset-[0_0_0_0.01%]" data-name="gogo-xpress-logo" data-node-id="I433:2720;843:4494;516:115">
            <img alt="" className="absolute block max-w-none size-full" src={imgGogoXpressLogo} />
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Header Left" data-node-id="I433:2720;843:4531">
        <div className="content-stretch flex gap-[4px] items-center justify-end relative shrink-0" data-name="User Avatar" data-node-id="I433:2720;843:4529">
          <MainNavigationIcons className="overflow-clip relative shrink-0 size-[34px]" type="Account" />
          <div className="flex flex-col font-['Poppins:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#333] text-[14px] tracking-[-0.28px] whitespace-nowrap" data-node-id="I433:2720;843:4528">
            <p className="leading-[normal]">Max Go</p>
          </div>
        </div>
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="General Icons" data-node-id="I433:2720;843:4532">
          <img alt="" className="absolute block max-w-none size-full" src={imgGeneralIcons} />
          <div className="absolute inset-[34.08%_17.36%_32.37%_20.87%]" data-name="chevron-down" data-node-id="I433:2720;843:4532;541:55">
            <img alt="" className="absolute block max-w-none size-full" src={imgChevronDown} />
          </div>
        </div>
      </div>
      <div className="-translate-y-1/2 absolute aspect-[24/24] right-[2%] top-1/2" data-name="Notif Bell" data-node-id="433:2721">
        <img alt="" className="absolute block max-w-none size-full" src={imgNotifBell} />
        <div className="absolute inset-[14.58%_19.06%_14.58%_19%]" data-name="bell" data-node-id="I433:2721;575:83">
          <img alt="" className="absolute block max-w-none size-full" src={imgBell} />
        </div>
        <div className="absolute inset-[16.67%_16.67%_58.33%_58.33%]" data-node-id="I433:2721;575:84">
          <img alt="" className="absolute block max-w-none size-full" src={imgEllipse16} />
        </div>
      </div>
    </div>
  );
}
