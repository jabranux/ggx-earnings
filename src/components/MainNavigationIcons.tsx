interface MainNavigationIconsProps {
  className?: string;
  status?: boolean;
  type?: "Home" | "Transactions" | "Links" | "Earnings" | "Plugins" | "Account" | "Info" | "Terms" | "Privacy" | "Rider" | "GGXSocial" | "Products" | "Mail";
}

const imgTypeHomeStatusActive = "http://localhost:3845/assets/48b1b4a3bf87f0080ea97cf456002ae34d432f5c.svg";
const imgPath = "http://localhost:3845/assets/0f8ad030bfcf57f7e1c0ee823f4da7fe1e3ba705.svg";
const imgShape = "http://localhost:3845/assets/262c8d5137777595239a38f88aeb5adcecc08603.svg";
const imgShape1 = "http://localhost:3845/assets/7184865a30a0067e2455083d52d8383a3e46b6cb.svg";
const imgCombinedShape = "http://localhost:3845/assets/8aa51f9d90b41f18ac1957d0109a29a2b9651bab.svg";
const imgShape2 = "http://localhost:3845/assets/680c7c4ff4ba8c8e2ec382d8a3f81b204eeee868.svg";
const imgUnion1 = "http://localhost:3845/assets/28563d71ec7fd62abe84fca33571e437c877f4ae.svg";
const imgShape3 = "http://localhost:3845/assets/0416e9901f485ece9322f6c2726b82a23248bdcb.svg";
const imgPath28 = "http://localhost:3845/assets/e7d341342be32ab170220eb26b500875e601f409.svg";
const imgSubtraction5 = "http://localhost:3845/assets/e4538cd1fc3a4da25bf54b94726d7aa219edbccf.svg";
const imgTypeProductsStatusInactive = "http://localhost:3845/assets/28a1ec1ded0ffc8c382f45d01b02158380bf1edf.svg";
const imgGroup590 = "http://localhost:3845/assets/baa1dc279f433ea11415c1c12ab270f12950321c.svg";
const imgGroup591 = "http://localhost:3845/assets/ec78ca3a4380fdc044c13d70dd51c382afb117db.svg";

export function MainNavigationIcons({ className, status = true, type = "Home" }: MainNavigationIconsProps) {
  const isAccountAndStatus = type === "Account" && status;
  const isEarningsAndStatus = type === "Earnings" && status;
  const isHomeAndNotStatus = type === "Home" && !status;
  const isMailAndNotStatus = type === "Mail" && !status;
  const isNotStatusAndIsProductsOrMail = !status && ["Products", "Mail"].includes(type);
  const isPluginsAndNotStatus = type === "Plugins" && !status;
  const isPrivacyAndNotStatus = type === "Privacy" && !status;
  const isProductsAndNotStatus = type === "Products" && !status;
  const isRiderAndNotStatus = type === "Rider" && !status;
  const isTermsAndNotStatus = type === "Terms" && !status;
  const isTransactionsAndNotStatus = type === "Transactions" && !status;
  
  return (
    <div className={className || "relative size-[20px]"} id={isMailAndNotStatus ? "node-2_315" : isProductsAndNotStatus ? "node-2_306" : isRiderAndNotStatus ? "node-2_298" : isPrivacyAndNotStatus ? "node-2_295" : isTermsAndNotStatus ? "node-2_292" : isPluginsAndNotStatus ? "node-2_283" : isTransactionsAndNotStatus ? "node-2_274" : isHomeAndNotStatus ? "node-2_269" : isAccountAndStatus ? "node-2_230" : isEarningsAndStatus ? "node-2_224" : "node-2_215"}>
      <img alt="" className="absolute block max-w-none size-full" src={isNotStatusAndIsProductsOrMail ? imgTypeProductsStatusInactive : imgTypeHomeStatusActive} />
      {(isEarningsAndStatus || isAccountAndStatus || isTransactionsAndNotStatus) && (
        <div className={`absolute ${isTransactionsAndNotStatus ? "inset-[12.5%]" : isAccountAndStatus ? "inset-[8.33%]" : "inset-[13.1%_12.5%_12.5%_12.5%]"}`} data-name="Shape" id={isTransactionsAndNotStatus ? "node-2_276" : isAccountAndStatus ? "node-2_232" : "node-2_226"}>
          <img alt="" className="absolute block max-w-none size-full" src={isTransactionsAndNotStatus ? imgShape2 : isAccountAndStatus ? imgShape1 : imgShape} />
        </div>
      )}
      {!status && ["Terms", "Products", "Mail"].includes(type) && (
        <div className={`absolute ${isMailAndNotStatus ? "inset-[20.12%_11.33%_22.61%_11.81%]" : isProductsAndNotStatus ? "inset-[10.04%_7.62%_11.53%_7.5%]" : "flex inset-[12.5%] items-center justify-center"}`} id={isMailAndNotStatus ? "node-2_319" : isProductsAndNotStatus ? "node-2_310" : undefined}>
          {isNotStatusAndIsProductsOrMail && <img alt="" className="absolute block max-w-none size-full" src={isMailAndNotStatus ? imgGroup591 : imgGroup590} />}
          {isTermsAndNotStatus && (
            <div className="flex-none rotate-90 size-[15px]">
              <div className="relative size-full" data-name="Shape" data-node-id="2:294">
                <img alt="" className="absolute block max-w-none size-full" src={imgShape3} />
              </div>
            </div>
          )}
        </div>
      )}
      {type === "Home" && status && (
        <div className="absolute inset-[8.34%_5.09%_8.32%_6.25%]" data-name="Path" data-node-id="2:217">
          <img alt="" className="absolute block max-w-none size-full" src={imgPath} />
        </div>
      )}
      {isHomeAndNotStatus && (
        <div className="absolute inset-[8.34%_5.09%_8.33%_6.25%]" data-name="Combined Shape" data-node-id="2:271">
          <img alt="" className="absolute block max-w-none size-full" src={imgCombinedShape} />
        </div>
      )}
      {isPluginsAndNotStatus && (
        <div className="absolute inset-[5.66%_19.58%_8.02%_19.59%]" data-name="Union 1" data-node-id="2:285">
          <img alt="" className="absolute block max-w-none size-full" src={imgUnion1} />
        </div>
      )}
      {isPrivacyAndNotStatus && (
        <div className="absolute inset-[12.5%_20.38%_12.5%_20.78%]" data-name="Path 28" data-node-id="2:297">
          <img alt="" className="absolute block max-w-none size-full" src={imgPath28} />
        </div>
      )}
      {isRiderAndNotStatus && (
        <div className="absolute inset-[12.4%_12.13%_12.43%_12.69%]" data-name="Subtraction 5" data-node-id="2:300">
          <img alt="" className="absolute block max-w-none size-full" src={imgSubtraction5} />
        </div>
      )}
    </div>
  );
}
