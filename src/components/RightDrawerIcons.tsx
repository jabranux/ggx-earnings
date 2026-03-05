interface RightDrawerIconsProps {
  className?: string;
  type?: "Addresses" | "Payout bank" | "FAQs" | "Serviceable areas" | "Logout" | "Login security" | "Arrow back" | "Share" | "Features" | "Referral" | "Question" | "Mail" | "Times" | "Hamburger" | "Perks";
}

const imgTypeAddresses = "http://localhost:3845/assets/41521c6ded9ba14cf1fb02030dc54872fe76dbce.svg";
const imgShape4 = "http://localhost:3845/assets/c1bc7d0693988df898c971b67b2017ed5b01649e.svg";
const imgTypeTimes = "http://localhost:3845/assets/3fe7f2b9c98fa714a94c227dee0199d3bbeafb6f.svg";

export function RightDrawerIcons({ className, type = "Addresses" }: RightDrawerIconsProps) {
  const isTimes = type === "Times";
  return (
    <div className={className || "relative size-[24px]"} id={isTimes ? "node-396_1716" : "node-396_1703"}>
      <img alt="" className="absolute block max-w-none size-full" src={imgTypeAddresses} />
      {type === "Addresses" && (
        <div className="absolute inset-[10.42%_12.5%_8.33%_10.42%]" data-name="Shape" data-node-id="396:1721">
          <img alt="" className="absolute block max-w-none size-full" src={imgShape4} />
        </div>
      )}
      {isTimes && <img alt="" className="absolute block max-w-none size-full" src={imgTypeTimes} />}
    </div>
  );
}
