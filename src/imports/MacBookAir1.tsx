import svgPaths from "./svg-1za90ohx67";
import imgImage3 from "figma:asset/2840b31b6b695ceceb345260bed7f08c43dd7624.png";
import imgKpmgIconJpeg from "figma:asset/4226bc1785b4b3ecde8c5c086703fa93a3d64909.png";

function Group() {
  return (
    <div className="absolute inset-[12.5%_8.33%]" data-name="Group">
      <div className="absolute inset-[-4.17%_-3.75%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.5 19.5">
          <g id="Group">
            <path d={svgPaths.p11a5f300} id="Vector" stroke="var(--stroke-0, #737373)" strokeWidth="1.5" />
            <path d="M13.75 18.75V0.750001" id="Vector_2" stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeWidth="1.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function SolarSidebarMinimalisticLinear() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="solar:sidebar-minimalistic-linear">
      <Group />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <div className="h-[42px] relative shrink-0 w-[170px]" data-name="image 3">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage3} />
      </div>
      <SolarSidebarMinimalisticLinear />
    </div>
  );
}

function Header() {
  return (
    <div className="relative shrink-0 w-full" data-name="Header">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center p-[16px] relative w-full">
          <Frame17 />
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-white overflow-clip relative rounded-[8px] shrink-0 size-[32px]">
      <div className="absolute left-[-5.67px] size-[44px] top-[-6px]" data-name="kpmg_icon.jpeg">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgKpmgIconJpeg} />
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col font-['Product_Sans:Regular',sans-serif] items-start justify-center min-h-px min-w-px not-italic relative" data-name="Text">
      <p className="leading-[1.5] min-w-full relative shrink-0 text-[#0a0a0a] text-[16px] w-[min-content] whitespace-pre-wrap">Your organization</p>
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[#737373] text-[12px] tracking-[0.24px] whitespace-nowrap">
        <p className="leading-[1.5]">Paid account</p>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[12px] items-center min-h-px min-w-px relative" data-name="Content">
      <Frame />
      <Text />
    </div>
  );
}

function User() {
  return (
    <div className="bg-white relative rounded-[8px] shadow-[0px_4px_8px_-5px_rgba(0,0,0,0.15),0px_0px_0px_1px_#e5e5e5] shrink-0 w-full" data-name="User">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[12px] py-[10px] relative w-full">
          <Content1 />
        </div>
      </div>
    </div>
  );
}

function Title() {
  return (
    <div className="relative shrink-0 w-full" data-name="Title">
      <div className="content-stretch flex items-start pb-[12px] px-[12px] relative w-full">
        <p className="font-['Inter_Tight:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#a3a3a3] text-[12px] tracking-[0.24px]">MAIN MENU</p>
      </div>
    </div>
  );
}

function HomeLine() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="home-line">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="home-line">
          <path d={svgPaths.p16138a00} id="Icon" stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Item() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative w-full">
          <HomeLine />
          <p className="flex-[1_0_0] font-['Inter_Tight:Medium',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#737373] text-[16px] tracking-[0.32px] whitespace-pre-wrap">Dashboard</p>
        </div>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[8.33%_12.5%]" data-name="Group">
      <div className="absolute inset-[-4.5%_-5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.5 18.1667">
          <g id="Group">
            <path d={svgPaths.p3b744780} id="Vector" stroke="var(--stroke-0, #737373)" strokeWidth="1.5" />
            <path d={svgPaths.p14667bd8} id="Vector_2" stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function HugeiconsWorkflowCircle() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]" data-name="hugeicons:workflow-circle-06">
      <Group1 />
    </div>
  );
}

function Item1() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative w-full">
          <HugeiconsWorkflowCircle />
          <p className="flex-[1_0_0] font-['Product_Sans:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#737373] text-[16px] tracking-[0.32px] whitespace-pre-wrap">Workflows</p>
        </div>
      </div>
    </div>
  );
}

function Wallet() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="wallet-03">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="wallet-03">
          <path d={svgPaths.p388bcb00} id="Icon" stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Item2() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative w-full">
          <Wallet />
          <p className="flex-[1_0_0] font-['Product_Sans:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#737373] text-[16px] tracking-[0.32px] whitespace-pre-wrap">Templates</p>
        </div>
      </div>
    </div>
  );
}

function Switch() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="switch-01">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="switch-01">
          <path d={svgPaths.p7fd2800} id="Icon" stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Item3() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative w-full">
          <Switch />
          <p className="flex-[1_0_0] font-['Product_Sans:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#737373] text-[16px] tracking-[0.32px] whitespace-pre-wrap">Connections</p>
        </div>
      </div>
    </div>
  );
}

function RiAiAgentLine() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="ri:ai-agent-line">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="ri:ai-agent-line">
          <path d={svgPaths.p1dad2180} fill="var(--fill-0, #737373)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconChevron() {
  return (
    <div className="relative size-[16px]" data-name="Icon / Chevron">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Chevron">
          <path d={svgPaths.p2ef90080} fill="var(--fill-0, black)" id="Union" />
        </g>
      </svg>
    </div>
  );
}

function Link() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative w-full">
          <RiAiAgentLine />
          <p className="flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[20px] min-h-px min-w-px not-italic relative text-[14px] text-black tracking-[-0.28px] whitespace-pre-wrap">Agents</p>
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-180">
              <IconChevron />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconChevron1() {
  return (
    <div className="relative size-[16px]" data-name="Icon / Chevron">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Chevron">
          <path d={svgPaths.p2ef90080} fill="var(--fill-0, black)" id="Union" />
        </g>
      </svg>
    </div>
  );
}

function Link1() {
  return (
    <div className="bg-[rgba(0,0,0,0.04)] relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Product_Sans:Regular',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[14px] text-black whitespace-pre-wrap">Finance</p>
          <div className="-translate-y-1/2 absolute h-[8px] left-[-13px] rounded-bl-[8px] top-1/2 w-[13px]" data-name="Radius">
            <div aria-hidden="true" className="absolute border-[#ddd] border-b-2 border-l-2 border-solid inset-0 pointer-events-none rounded-bl-[8px]" />
          </div>
          <div className="flex items-center justify-center relative shrink-0 size-[16px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "153.5" } as React.CSSProperties}>
            <div className="-rotate-90 flex-none">
              <IconChevron1 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconChevron2() {
  return (
    <div className="relative size-[16px]" data-name="Icon / Chevron">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Chevron">
          <path d={svgPaths.p2ef90080} fill="var(--fill-0, black)" id="Union" />
        </g>
      </svg>
    </div>
  );
}

function Link2() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Product_Sans:Regular',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#757575] text-[14px] whitespace-pre-wrap">Legal</p>
          <div className="-translate-y-1/2 absolute h-[8px] left-[-13px] rounded-bl-[8px] top-1/2 w-[13px]" data-name="Radius">
            <div aria-hidden="true" className="absolute border-[#ddd] border-b-2 border-l-2 border-solid inset-0 pointer-events-none rounded-bl-[8px]" />
          </div>
          <div className="flex items-center justify-center relative shrink-0 size-[16px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "153.5" } as React.CSSProperties}>
            <div className="-rotate-90 flex-none">
              <IconChevron2 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IconChevron3() {
  return (
    <div className="relative size-[16px]" data-name="Icon / Chevron">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Chevron">
          <path d={svgPaths.p2ef90080} fill="var(--fill-0, black)" id="Union" />
        </g>
      </svg>
    </div>
  );
}

function Link3() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Product_Sans:Regular',sans-serif] leading-[16px] min-h-px min-w-px not-italic relative text-[#757575] text-[14px] whitespace-pre-wrap">HR</p>
          <div className="-translate-y-1/2 absolute h-[8px] left-[-13px] rounded-bl-[8px] top-1/2 w-[13px]" data-name="Radius">
            <div aria-hidden="true" className="absolute border-[#ddd] border-b-2 border-l-2 border-solid inset-0 pointer-events-none rounded-bl-[8px]" />
          </div>
          <div className="flex items-center justify-center relative shrink-0 size-[16px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "153.5" } as React.CSSProperties}>
            <div className="-rotate-90 flex-none">
              <IconChevron3 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LinksContainer() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[198px]" data-name="Links container">
      <Link1 />
      <Link2 />
      <Link3 />
      <div className="absolute bg-[#f6f6f6] bottom-[17.27%] left-[-13px] top-0 w-[2px]" data-name="Line">
        <div aria-hidden="true" className="absolute border border-[#ddd] border-solid inset-0 pointer-events-none" />
      </div>
    </div>
  );
}

function Dropdown() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-end relative shrink-0 w-full" data-name="Dropdown">
      <Link />
      <LinksContainer />
    </div>
  );
}

function Newspaper() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Newspaper">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Newspaper">
          <path d={svgPaths.p33567740} fill="var(--fill-0, #737373)" id="Vector" stroke="var(--stroke-0, #737373)" strokeWidth="0.1" />
        </g>
      </svg>
    </div>
  );
}

function Item4() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative w-full">
          <Newspaper />
          <p className="flex-[1_0_0] font-['Product_Sans:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#737373] text-[16px] tracking-[0.32px] whitespace-pre-wrap">Knowledge Base</p>
        </div>
      </div>
    </div>
  );
}

function Menu1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Menu">
      <Item />
      <Item1 />
      <Item2 />
      <Item3 />
      <Dropdown />
      <Item4 />
    </div>
  );
}

function Menu() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Menu">
      <Title />
      <Menu1 />
    </div>
  );
}

function Title1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Title">
      <div className="content-stretch flex items-start pb-[12px] pt-[8px] px-[12px] relative w-full">
        <p className="font-['Product_Sans_Medium:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#a3a3a3] text-[12px]">OTHERS</p>
      </div>
    </div>
  );
}

function Settings() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="settings-01">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_1_427)" id="settings-01">
          <g id="Icon">
            <path d={svgPaths.p3b27f100} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            <path d={svgPaths.p2953b100} stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_427">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Item5() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative w-full">
          <Settings />
          <p className="flex-[1_0_0] font-['Product_Sans:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#737373] text-[16px] tracking-[0.32px] whitespace-pre-wrap">Settings</p>
        </div>
      </div>
    </div>
  );
}

function Bell() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Bell">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Bell">
          <path d={svgPaths.p9088000} fill="var(--fill-0, #737373)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Item6() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative w-full">
          <Bell />
          <p className="flex-[1_0_0] font-['Product_Sans:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#737373] text-[16px] tracking-[0.32px] whitespace-pre-wrap">Notifications</p>
        </div>
      </div>
    </div>
  );
}

function HelpCircle() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="help-circle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_1_416)" id="help-circle">
          <path d={svgPaths.p11186500} id="Icon" stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_1_416">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Item7() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative w-full">
          <HelpCircle />
          <p className="flex-[1_0_0] font-['Product_Sans:Regular',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#737373] text-[16px] tracking-[0.32px] whitespace-pre-wrap">Help Center</p>
        </div>
      </div>
    </div>
  );
}

function Menu3() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Menu">
      <Item5 />
      <Item6 />
      <Item7 />
    </div>
  );
}

function Menu2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Menu">
      <Title1 />
      <Menu3 />
    </div>
  );
}

function Content() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Content">
      <div className="content-stretch flex flex-col gap-[24px] items-start px-[16px] py-[20px] relative size-full">
        <User />
        <Menu />
        <Menu2 />
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-[#121212] content-stretch flex flex-col items-center justify-center px-[8px] py-[4px] relative rounded-[8px] shrink-0 size-[32px]">
      <p className="font-['Product_Sans_Medium:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-white">VI</p>
    </div>
  );
}

function Footer() {
  return (
    <div className="bg-[#fafafa] relative shrink-0 w-full" data-name="Footer">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-r border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[16px] relative w-full">
          <Frame1 />
          <p className="flex-[1_0_0] font-['Product_Sans:Regular',sans-serif] h-[24px] leading-[1.5] min-h-px min-w-px not-italic relative text-[16px] text-black whitespace-pre-wrap">User name</p>
        </div>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <div className="absolute bg-[#fafafa] content-stretch flex flex-col h-[832px] items-start left-0 top-0 w-[270px]" data-name="Nav">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-r border-solid inset-0 pointer-events-none" />
      <Header />
      <Content />
      <Footer />
    </div>
  );
}

function Search1() {
  return (
    <div className="absolute inset-[11.58%_10.24%_8.33%_11.58%]" data-name="Search">
      <div className="absolute inset-[-4.68%_-4.8%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7095 14.0146">
          <g id="Search">
            <circle cx="6.59237" cy="6.59237" id="Ellipse_739" r="5.99237" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
            <path d={svgPaths.p28ef0028} id="Line_181" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Search() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Search">
      <Search1 />
    </div>
  );
}

function SearchBar() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-full items-center overflow-clip px-[12px] py-[8px] relative rounded-[8px] shadow-[0px_4px_8px_-5px_rgba(0,0,0,0.15),0px_0px_0px_1px_#e5e5e5] shrink-0 w-[350px]" data-name="Search Bar">
      <Search />
      <div className="flex flex-[1_0_0] flex-col font-['Product_Sans:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#737373] text-[14px] tracking-[0.28px]">
        <p className="leading-[1.5] whitespace-pre-wrap">{`Search for anything `}</p>
      </div>
    </div>
  );
}

function Header1() {
  return (
    <div className="absolute bg-white content-stretch flex items-center px-[24px] py-[16px] right-0 top-0 w-[1010px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center self-stretch">
        <SearchBar />
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents inset-[14.71%_52.12%_-9.89%_15.47%]" data-name="Group">
      <div className="absolute flex inset-[14.71%_52.12%_-9.89%_15.47%] items-center justify-center">
        <div className="flex-none h-[87px] rotate-[-7.98deg] w-[78.792px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 78.7925 87">
              <path d={svgPaths.p10fdb800} fill="url(#paint0_linear_1_411)" id="Rectangle 5615" />
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_411" x1="39.3962" x2="39.3962" y1="0" y2="87">
                  <stop stopColor="white" />
                  <stop offset="1" stopColor="#F3F3F3" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group17() {
  return (
    <div className="absolute contents inset-[30.79%_65.89%_48.49%_18.71%]">
      <div className="absolute flex inset-[32.8%_71.68%_58.84%_18.71%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[-7.98deg] w-[26.264px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.2642 4.92453">
              <path d={svgPaths.p1423ad80} fill="var(--fill-0, #6366F2)" fillOpacity="0.2" id="Rectangle 5617" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[41.15%_65.89%_48.49%_19.25%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[-7.98deg] w-[41.038px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.0377 4.92453">
              <path d={svgPaths.p19592380} fill="var(--fill-0, #6366F2)" fillOpacity="0.4" id="Rectangle 5618" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group18() {
  return (
    <div className="absolute contents inset-[52.31%_64.78%_26.97%_19.82%]">
      <div className="absolute flex inset-[54.32%_70.58%_37.33%_19.82%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[-7.98deg] w-[26.264px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.2642 4.92453">
              <path d={svgPaths.p1423ad80} fill="var(--fill-0, #6366F2)" fillOpacity="0.2" id="Rectangle 5617" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[62.67%_64.78%_26.97%_20.35%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[-7.98deg] w-[41.038px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.0377 4.92453">
              <path d={svgPaths.p19592380} fill="var(--fill-0, #6366F2)" fillOpacity="0.4" id="Rectangle 5618" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group19() {
  return (
    <div className="absolute contents inset-[73.82%_63.68%_5.45%_20.93%]">
      <div className="absolute flex inset-[75.83%_69.47%_15.81%_20.93%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[-7.98deg] w-[26.264px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.2642 4.92453">
              <path d={svgPaths.p1423ad80} fill="var(--fill-0, #6366F2)" fillOpacity="0.2" id="Rectangle 5617" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[84.18%_63.68%_5.45%_21.46%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[-7.98deg] w-[41.038px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.0377 4.92453">
              <path d={svgPaths.p19592380} fill="var(--fill-0, #6366F2)" fillOpacity="0.4" id="Rectangle 5618" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group46() {
  return (
    <div className="absolute contents inset-[14.71%_52.12%_-9.89%_15.47%]">
      <Group2 />
      <Group17 />
      <Group18 />
      <Group19 />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute bottom-[-9.41%] contents left-1/2 right-[17.79%] top-[14.71%]" data-name="Group">
      <div className="absolute bottom-[-9.41%] flex items-center justify-center left-1/2 right-[17.79%] top-[14.71%]">
        <div className="flex-none h-[87px] rotate-[7.55deg] w-[78.792px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 78.7925 87">
              <path d={svgPaths.p10fdb800} fill="url(#paint0_linear_1_411)" id="Rectangle 5615" />
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_411" x1="39.3962" x2="39.3962" y1="0" y2="87">
                  <stop stopColor="white" />
                  <stop offset="1" stopColor="#F3F3F3" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group20() {
  return (
    <div className="absolute contents inset-[27.62%_29.2%_51.94%_55.43%]">
      <div className="absolute flex inset-[27.62%_34.47%_64.21%_55.93%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[7.55deg] w-[26.264px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.2642 4.92453">
              <path d={svgPaths.p1423ad80} fill="var(--fill-0, black)" fillOpacity="0.2" id="Rectangle 5617" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[37.99%_29.71%_51.94%_55.43%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[7.55deg] w-[41.038px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.0377 4.92453">
              <path d={svgPaths.p19592380} fill="var(--fill-0, black)" fillOpacity="0.3" id="Rectangle 5618" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group21() {
  return (
    <div className="absolute contents inset-[49.16%_30.25%_30.4%_54.38%]">
      <div className="absolute flex inset-[49.16%_35.52%_42.67%_54.88%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[7.55deg] w-[26.264px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.2642 4.92453">
              <path d={svgPaths.p1423ad80} fill="var(--fill-0, black)" fillOpacity="0.2" id="Rectangle 5617" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[59.53%_30.75%_30.4%_54.38%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[7.55deg] w-[41.038px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.0377 4.92453">
              <path d={svgPaths.p19592380} fill="var(--fill-0, black)" fillOpacity="0.3" id="Rectangle 5618" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group22() {
  return (
    <div className="absolute contents inset-[70.7%_31.3%_8.86%_53.33%]">
      <div className="absolute flex inset-[70.7%_36.57%_21.13%_53.84%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[7.55deg] w-[26.264px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.2642 4.92453">
              <path d={svgPaths.p1423ad80} fill="var(--fill-0, black)" fillOpacity="0.2" id="Rectangle 5617" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[81.07%_31.8%_8.86%_53.33%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[7.55deg] w-[41.038px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.0377 4.92453">
              <path d={svgPaths.p19592380} fill="var(--fill-0, black)" fillOpacity="0.3" id="Rectangle 5618" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group47() {
  return (
    <div className="absolute bottom-[-9.41%] contents left-1/2 right-[17.79%] top-[14.71%]">
      <Group3 />
      <Group20 />
      <Group21 />
      <Group22 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-[rgba(99,102,242,0.08)] h-[102px] overflow-clip relative rounded-[12px] shrink-0 w-full">
      <Group46 />
      <Group47 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start leading-[0] not-italic relative shrink-0 text-[16px] w-full">
      <div className="flex flex-col font-['Product_Sans_Medium:Regular',sans-serif] justify-center relative shrink-0 text-black w-full">
        <p className="leading-[1.5] whitespace-pre-wrap">Automated Auditor</p>
      </div>
      <div className="flex flex-col font-['Product_Sans:Regular',sans-serif] justify-center relative shrink-0 text-[#818181] w-full">
        <p className="leading-[normal] whitespace-pre-wrap">Compare your audit reports with ease</p>
      </div>
    </div>
  );
}

function ArrowRight() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="ArrowRight">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="ArrowRight">
          <path d={svgPaths.p24132440} fill="var(--fill-0, #6366F2)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="flex flex-col font-['Product_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#6366f2] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Use agent</p>
      </div>
      <ArrowRight />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-[263px]">
      <Frame5 />
      <Frame7 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame4 />
      <Frame8 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative rounded-[12px] shrink-0 w-[310px]">
      <div className="content-stretch flex flex-col items-start overflow-clip p-[16px] relative rounded-[inherit] w-full">
        <Frame14 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.12)] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents inset-[59.8%_16.19%_5.88%_31.65%]" data-name="Group">
      <div className="absolute inset-[59.8%_16.19%_5.88%_31.65%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 145 35">
          <path d={svgPaths.p25f44b20} fill="var(--fill-0, white)" id="Rectangle 5623" />
        </svg>
      </div>
    </div>
  );
}

function Group40() {
  return (
    <div className="absolute contents inset-[59.8%_16.19%_5.88%_31.65%]">
      <Group4 />
    </div>
  );
}

function Star() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Star">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Star">
          <path d={svgPaths.p3617e880} fill="var(--fill-0, #6366F2)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[100px]">
      <div className="bg-[#dcdcf8] h-[6px] rounded-[18px] shrink-0 w-[44px]" />
      <div className="bg-[#bcbef6] h-[6px] rounded-[18px] shrink-0 w-full" />
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute content-stretch flex gap-[7px] items-center left-[99px] top-[70px]">
      <Star />
      <Frame12 />
    </div>
  );
}

function Group50() {
  return (
    <div className="absolute contents inset-[59.8%_16.19%_5.88%_31.65%]">
      <Group40 />
      <Frame10 />
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents inset-[101.96%_31.65%_-36.27%_16.19%]" data-name="Group">
      <div className="absolute inset-[101.96%_31.65%_-36.27%_16.19%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 145 35">
          <path d={svgPaths.p25f44b20} fill="var(--fill-0, white)" id="Rectangle 5623" />
        </svg>
      </div>
    </div>
  );
}

function Group41() {
  return (
    <div className="absolute contents inset-[101.96%_31.65%_-36.27%_16.19%]">
      <Group5 />
    </div>
  );
}

function Star1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Star">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Star">
          <path d={svgPaths.p3617e880} fill="var(--fill-0, #6366F2)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[100px]">
      <div className="bg-[#dcdcf8] h-[6px] rounded-[18px] shrink-0 w-[44px]" />
      <div className="bg-[#bcbef6] h-[6px] rounded-[18px] shrink-0 w-full" />
    </div>
  );
}

function Frame16() {
  return (
    <div className="absolute content-stretch flex gap-[7px] items-center left-[56px] top-[113px]">
      <Star1 />
      <Frame18 />
    </div>
  );
}

function Group49() {
  return (
    <div className="absolute contents inset-[101.96%_31.65%_-36.27%_16.19%]">
      <Group41 />
      <Frame16 />
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents inset-[17.65%_31.65%_48.04%_16.19%]" data-name="Group">
      <div className="absolute inset-[17.65%_31.65%_48.04%_16.19%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 145 35">
          <path d={svgPaths.p25f44b20} fill="var(--fill-0, white)" id="Rectangle 5623" />
        </svg>
      </div>
    </div>
  );
}

function Group42() {
  return (
    <div className="absolute contents inset-[17.65%_31.65%_48.04%_16.19%]">
      <Group6 />
    </div>
  );
}

function Star2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Star">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Star">
          <path d={svgPaths.p3617e880} fill="var(--fill-0, #6366F2)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[100px]">
      <div className="bg-[#dcdcf8] h-[6px] rounded-[18px] shrink-0 w-[44px]" />
      <div className="bg-[#bcbef6] h-[6px] rounded-[18px] shrink-0 w-full" />
    </div>
  );
}

function Frame19() {
  return (
    <div className="absolute content-stretch flex gap-[7px] items-center left-[56px] top-[27px]">
      <Star2 />
      <Frame20 />
    </div>
  );
}

function Group48() {
  return (
    <div className="absolute contents left-[45px] top-[18px]">
      <Group42 />
      <Frame19 />
    </div>
  );
}

function Group51() {
  return (
    <div className="absolute contents left-[45px] top-[18px]">
      <Group50 />
      <Group49 />
      <Group48 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="bg-[rgba(99,102,242,0.08)] h-[102px] overflow-clip relative rounded-[12px] shrink-0 w-full">
      <Group51 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start leading-[0] not-italic relative shrink-0 text-[16px] w-full">
      <div className="flex flex-col font-['Product_Sans_Medium:Regular',sans-serif] justify-center relative shrink-0 text-black w-full">
        <p className="leading-[1.5] whitespace-pre-wrap">Report Summarizer</p>
      </div>
      <div className="flex flex-col font-['Product_Sans:Regular',sans-serif] justify-center relative shrink-0 text-[#818181] w-full">
        <p className="leading-[normal] whitespace-pre-wrap">Summarize key findings from reports</p>
      </div>
    </div>
  );
}

function ArrowRight1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="ArrowRight">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="ArrowRight">
          <path d={svgPaths.p24132440} fill="var(--fill-0, #6366F2)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="flex flex-col font-['Product_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#6366f2] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Use agent</p>
      </div>
      <ArrowRight1 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-[263px]">
      <Frame22 />
      <Frame23 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[278px]">
      <Frame6 />
      <Frame21 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="relative rounded-[12px] shrink-0 w-[310px]">
      <div className="content-stretch flex flex-col items-start overflow-clip p-[16px] relative rounded-[inherit] w-full">
        <Frame15 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.12)] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Group23() {
  return (
    <div className="absolute contents inset-[102.04%_49%_-16.18%_37.35%]">
      <div className="absolute inset-[102.04%_53.91%_-6.51%_37.35%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.2892 4.55422">
          <path d={svgPaths.p2e35900} fill="var(--fill-0, #B4DAFF)" id="Rectangle 5617" />
        </svg>
      </div>
      <div className="absolute inset-[111.72%_49%_-16.18%_37.35%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 37.9518 4.55422">
          <path d={svgPaths.p35948980} fill="var(--fill-0, #DFEAFB)" id="Rectangle 5618" />
        </svg>
      </div>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute contents inset-[12.75%_38.9%_57.49%_34.89%]" data-name="Group">
      <div className="absolute inset-[12.75%_38.9%_57.49%_34.89%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 72.8675 30.3614">
          <path d={svgPaths.p767d000} fill="var(--fill-0, #6366F2)" id="Rectangle 5616" />
        </svg>
      </div>
    </div>
  );
}

function Group16() {
  return (
    <div className="absolute contents inset-[20.93%_49%_64.93%_37.35%]">
      <div className="absolute inset-[20.93%_53.91%_74.6%_37.35%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.2892 4.55422">
          <path d={svgPaths.p2e35900} fill="var(--fill-0, #BCBEF6)" id="Rectangle 5617" />
        </svg>
      </div>
      <div className="absolute inset-[30.6%_49%_64.93%_37.35%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 37.9518 4.55422">
          <path d={svgPaths.p35948980} fill="var(--fill-0, white)" id="Rectangle 5618" />
        </svg>
      </div>
    </div>
  );
}

function Group24() {
  return (
    <div className="absolute contents inset-[12.75%_38.9%_57.49%_34.89%]">
      <Group7 />
      <Group16 />
    </div>
  );
}

function Group53() {
  return (
    <div className="absolute contents inset-[12.75%_38.9%_-16.18%_34.89%]">
      <Group23 />
      <Group24 />
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute bottom-[-35.29%] contents left-[33.81%] right-[37.84%] top-1/2" data-name="Group">
      <div className="absolute bottom-[-35.29%] left-[33.81%] right-[37.84%] top-1/2">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 78.7925 87">
          <path d={svgPaths.p10fdb800} fill="url(#paint0_linear_1_411)" id="Rectangle 5615" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_411" x1="39.3962" x2="39.3962" y1="0" y2="87">
              <stop stopColor="white" />
              <stop offset="1" stopColor="#F3F3F3" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Group25() {
  return (
    <div className="absolute contents inset-[62.07%_48.77%_22.64%_36.47%]">
      <div className="absolute inset-[62.07%_54.08%_33.1%_36.47%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.2642 4.92453">
          <path d={svgPaths.p1423ad80} fill="var(--fill-0, #6366F2)" fillOpacity="0.2" id="Rectangle 5617" />
        </svg>
      </div>
      <div className="absolute inset-[72.53%_48.77%_22.64%_36.47%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.0377 4.92453">
          <path d={svgPaths.p19592380} fill="var(--fill-0, #6366F2)" fillOpacity="0.4" id="Rectangle 5618" />
        </svg>
      </div>
    </div>
  );
}

function Group26() {
  return (
    <div className="absolute contents inset-[83.8%_48.77%_0.92%_36.47%]">
      <div className="absolute inset-[83.8%_54.08%_11.38%_36.47%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.2642 4.92453">
          <path d={svgPaths.p1423ad80} fill="var(--fill-0, #6366F2)" fillOpacity="0.2" id="Rectangle 5617" />
        </svg>
      </div>
      <div className="absolute inset-[94.26%_48.77%_0.92%_36.47%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.0377 4.92453">
          <path d={svgPaths.p19592380} fill="var(--fill-0, #6366F2)" fillOpacity="0.4" id="Rectangle 5618" />
        </svg>
      </div>
    </div>
  );
}

function Group27() {
  return (
    <div className="absolute contents inset-[105.52%_48.77%_-20.81%_36.47%]">
      <div className="absolute inset-[105.52%_54.08%_-10.35%_36.47%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.2642 4.92453">
          <path d={svgPaths.p1423ad80} fill="var(--fill-0, #6366F2)" fillOpacity="0.2" id="Rectangle 5617" />
        </svg>
      </div>
      <div className="absolute inset-[115.98%_48.77%_-20.81%_36.47%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.0377 4.92453">
          <path d={svgPaths.p19592380} fill="var(--fill-0, #6366F2)" fillOpacity="0.4" id="Rectangle 5618" />
        </svg>
      </div>
    </div>
  );
}

function Group54() {
  return (
    <div className="absolute bottom-[-35.29%] contents left-[33.81%] right-[37.84%] top-1/2">
      <Group8 />
      <Group25 />
      <Group26 />
      <Group27 />
    </div>
  );
}

function Group52() {
  return (
    <div className="absolute contents inset-[12.75%_37.84%_-35.29%_33.81%]">
      <Group53 />
      <Group54 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="bg-[rgba(99,102,242,0.08)] h-[102px] overflow-clip relative rounded-[12px] shrink-0 w-full">
      <Group52 />
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start leading-[0] not-italic relative shrink-0 text-[16px] w-full">
      <div className="flex flex-col font-['Product_Sans_Medium:Regular',sans-serif] justify-center relative shrink-0 text-black w-full">
        <p className="leading-[1.5] whitespace-pre-wrap">Report Generator</p>
      </div>
      <div className="flex flex-col font-['Product_Sans:Regular',sans-serif] justify-center relative shrink-0 text-[#818181] w-full">
        <p className="leading-[normal] whitespace-pre-wrap">Generate custom reports with AI</p>
      </div>
    </div>
  );
}

function ArrowRight2() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="ArrowRight">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="ArrowRight">
          <path d={svgPaths.p24132440} fill="var(--fill-0, #6366F2)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="flex flex-col font-['Product_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#6366f2] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Use agent</p>
      </div>
      <ArrowRight2 />
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-[263px]">
      <Frame28 />
      <Frame29 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[278px]">
      <Frame26 />
      <Frame27 />
    </div>
  );
}

function Frame24() {
  return (
    <div className="relative rounded-[12px] shrink-0 w-[310px]">
      <div className="content-stretch flex flex-col items-start overflow-clip p-[16px] relative rounded-[inherit] w-full">
        <Frame25 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.12)] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame2 />
      <Frame9 />
      <Frame24 />
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute contents inset-[14.71%_52.12%_-9.89%_15.47%]" data-name="Group">
      <div className="absolute flex inset-[14.71%_52.12%_-9.89%_15.47%] items-center justify-center">
        <div className="flex-none h-[87px] rotate-[-7.98deg] w-[78.792px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 78.7925 87">
              <path d={svgPaths.p10fdb800} fill="url(#paint0_linear_1_411)" id="Rectangle 5615" />
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_411" x1="39.3962" x2="39.3962" y1="0" y2="87">
                  <stop stopColor="white" />
                  <stop offset="1" stopColor="#F3F3F3" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group28() {
  return (
    <div className="absolute contents inset-[30.79%_65.89%_48.49%_18.71%]">
      <div className="absolute flex inset-[32.8%_71.68%_58.84%_18.71%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[-7.98deg] w-[26.264px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.2642 4.92453">
              <path d={svgPaths.p1423ad80} fill="var(--fill-0, #6366F2)" fillOpacity="0.2" id="Rectangle 5617" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[41.15%_65.89%_48.49%_19.25%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[-7.98deg] w-[41.038px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.0377 4.92453">
              <path d={svgPaths.p19592380} fill="var(--fill-0, #6366F2)" fillOpacity="0.4" id="Rectangle 5618" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group29() {
  return (
    <div className="absolute contents inset-[52.31%_64.78%_26.97%_19.82%]">
      <div className="absolute flex inset-[54.32%_70.58%_37.33%_19.82%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[-7.98deg] w-[26.264px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.2642 4.92453">
              <path d={svgPaths.p1423ad80} fill="var(--fill-0, #6366F2)" fillOpacity="0.2" id="Rectangle 5617" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[62.67%_64.78%_26.97%_20.35%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[-7.98deg] w-[41.038px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.0377 4.92453">
              <path d={svgPaths.p19592380} fill="var(--fill-0, #6366F2)" fillOpacity="0.4" id="Rectangle 5618" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group30() {
  return (
    <div className="absolute contents inset-[73.82%_63.68%_5.45%_20.93%]">
      <div className="absolute flex inset-[75.83%_69.47%_15.81%_20.93%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[-7.98deg] w-[26.264px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.2642 4.92453">
              <path d={svgPaths.p1423ad80} fill="var(--fill-0, #6366F2)" fillOpacity="0.2" id="Rectangle 5617" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[84.18%_63.68%_5.45%_21.46%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[-7.98deg] w-[41.038px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.0377 4.92453">
              <path d={svgPaths.p19592380} fill="var(--fill-0, #6366F2)" fillOpacity="0.4" id="Rectangle 5618" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group55() {
  return (
    <div className="absolute contents inset-[14.71%_52.12%_-9.89%_15.47%]">
      <Group9 />
      <Group28 />
      <Group29 />
      <Group30 />
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute bottom-[-9.41%] contents left-1/2 right-[17.79%] top-[14.71%]" data-name="Group">
      <div className="absolute bottom-[-9.41%] flex items-center justify-center left-1/2 right-[17.79%] top-[14.71%]">
        <div className="flex-none h-[87px] rotate-[7.55deg] w-[78.792px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 78.7925 87">
              <path d={svgPaths.p10fdb800} fill="url(#paint0_linear_1_411)" id="Rectangle 5615" />
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_411" x1="39.3962" x2="39.3962" y1="0" y2="87">
                  <stop stopColor="white" />
                  <stop offset="1" stopColor="#F3F3F3" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group31() {
  return (
    <div className="absolute contents inset-[27.62%_29.2%_51.94%_55.43%]">
      <div className="absolute flex inset-[27.62%_34.47%_64.21%_55.93%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[7.55deg] w-[26.264px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.2642 4.92453">
              <path d={svgPaths.p1423ad80} fill="var(--fill-0, black)" fillOpacity="0.2" id="Rectangle 5617" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[37.99%_29.71%_51.94%_55.43%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[7.55deg] w-[41.038px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.0377 4.92453">
              <path d={svgPaths.p19592380} fill="var(--fill-0, black)" fillOpacity="0.3" id="Rectangle 5618" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group32() {
  return (
    <div className="absolute contents inset-[49.16%_30.25%_30.4%_54.38%]">
      <div className="absolute flex inset-[49.16%_35.52%_42.67%_54.88%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[7.55deg] w-[26.264px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.2642 4.92453">
              <path d={svgPaths.p1423ad80} fill="var(--fill-0, black)" fillOpacity="0.2" id="Rectangle 5617" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[59.53%_30.75%_30.4%_54.38%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[7.55deg] w-[41.038px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.0377 4.92453">
              <path d={svgPaths.p19592380} fill="var(--fill-0, black)" fillOpacity="0.3" id="Rectangle 5618" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group33() {
  return (
    <div className="absolute contents inset-[70.7%_31.3%_8.86%_53.33%]">
      <div className="absolute flex inset-[70.7%_36.57%_21.13%_53.84%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[7.55deg] w-[26.264px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.2642 4.92453">
              <path d={svgPaths.p1423ad80} fill="var(--fill-0, black)" fillOpacity="0.2" id="Rectangle 5617" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex inset-[81.07%_31.8%_8.86%_53.33%] items-center justify-center">
        <div className="flex-none h-[4.925px] rotate-[7.55deg] w-[41.038px]">
          <div className="relative size-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.0377 4.92453">
              <path d={svgPaths.p19592380} fill="var(--fill-0, black)" fillOpacity="0.3" id="Rectangle 5618" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Group56() {
  return (
    <div className="absolute bottom-[-9.41%] contents left-1/2 right-[17.79%] top-[14.71%]">
      <Group10 />
      <Group31 />
      <Group32 />
      <Group33 />
    </div>
  );
}

function Frame32() {
  return (
    <div className="bg-[rgba(99,102,242,0.08)] h-[102px] overflow-clip relative rounded-[12px] shrink-0 w-full">
      <Group55 />
      <Group56 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start leading-[0] not-italic relative shrink-0 text-[16px] w-full">
      <div className="flex flex-col font-['Product_Sans_Medium:Regular',sans-serif] justify-center relative shrink-0 text-black w-full">
        <p className="leading-[1.5] whitespace-pre-wrap">Agent 4</p>
      </div>
      <div className="flex flex-col font-['Product_Sans:Regular',sans-serif] justify-center relative shrink-0 text-[#818181] w-full">
        <p className="leading-[normal] whitespace-pre-wrap">Compare your audit reports with ease</p>
      </div>
    </div>
  );
}

function ArrowRight3() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="ArrowRight">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="ArrowRight">
          <path d={svgPaths.p24132440} fill="var(--fill-0, #6366F2)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame35() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="flex flex-col font-['Product_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#6366f2] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Use agent</p>
      </div>
      <ArrowRight3 />
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-[263px]">
      <Frame34 />
      <Frame35 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame32 />
      <Frame33 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="relative rounded-[12px] shrink-0 w-[310px]">
      <div className="content-stretch flex flex-col items-start overflow-clip p-[16px] relative rounded-[inherit] w-full">
        <Frame31 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.12)] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute contents inset-[59.8%_16.19%_5.88%_31.65%]" data-name="Group">
      <div className="absolute inset-[59.8%_16.19%_5.88%_31.65%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 145 35">
          <path d={svgPaths.p25f44b20} fill="var(--fill-0, white)" id="Rectangle 5623" />
        </svg>
      </div>
    </div>
  );
}

function Group43() {
  return (
    <div className="absolute contents inset-[59.8%_16.19%_5.88%_31.65%]">
      <Group11 />
    </div>
  );
}

function Star3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Star">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Star">
          <path d={svgPaths.p3617e880} fill="var(--fill-0, #6366F2)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame40() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[100px]">
      <div className="bg-[#dcdcf8] h-[6px] rounded-[18px] shrink-0 w-[44px]" />
      <div className="bg-[#bcbef6] h-[6px] rounded-[18px] shrink-0 w-full" />
    </div>
  );
}

function Frame39() {
  return (
    <div className="absolute content-stretch flex gap-[7px] items-center left-[99px] top-[70px]">
      <Star3 />
      <Frame40 />
    </div>
  );
}

function Group58() {
  return (
    <div className="absolute contents inset-[59.8%_16.19%_5.88%_31.65%]">
      <Group43 />
      <Frame39 />
    </div>
  );
}

function Group12() {
  return (
    <div className="absolute contents inset-[101.96%_31.65%_-36.27%_16.19%]" data-name="Group">
      <div className="absolute inset-[101.96%_31.65%_-36.27%_16.19%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 145 35">
          <path d={svgPaths.p25f44b20} fill="var(--fill-0, white)" id="Rectangle 5623" />
        </svg>
      </div>
    </div>
  );
}

function Group44() {
  return (
    <div className="absolute contents inset-[101.96%_31.65%_-36.27%_16.19%]">
      <Group12 />
    </div>
  );
}

function Star4() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Star">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Star">
          <path d={svgPaths.p3617e880} fill="var(--fill-0, #6366F2)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame42() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[100px]">
      <div className="bg-[#dcdcf8] h-[6px] rounded-[18px] shrink-0 w-[44px]" />
      <div className="bg-[#bcbef6] h-[6px] rounded-[18px] shrink-0 w-full" />
    </div>
  );
}

function Frame41() {
  return (
    <div className="absolute content-stretch flex gap-[7px] items-center left-[56px] top-[113px]">
      <Star4 />
      <Frame42 />
    </div>
  );
}

function Group59() {
  return (
    <div className="absolute contents inset-[101.96%_31.65%_-36.27%_16.19%]">
      <Group44 />
      <Frame41 />
    </div>
  );
}

function Group13() {
  return (
    <div className="absolute contents inset-[17.65%_31.65%_48.04%_16.19%]" data-name="Group">
      <div className="absolute inset-[17.65%_31.65%_48.04%_16.19%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 145 35">
          <path d={svgPaths.p25f44b20} fill="var(--fill-0, white)" id="Rectangle 5623" />
        </svg>
      </div>
    </div>
  );
}

function Group45() {
  return (
    <div className="absolute contents inset-[17.65%_31.65%_48.04%_16.19%]">
      <Group13 />
    </div>
  );
}

function Star5() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Star">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Star">
          <path d={svgPaths.p3617e880} fill="var(--fill-0, #6366F2)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame44() {
  return (
    <div className="content-stretch flex flex-col gap-[5px] items-start relative shrink-0 w-[100px]">
      <div className="bg-[#dcdcf8] h-[6px] rounded-[18px] shrink-0 w-[44px]" />
      <div className="bg-[#bcbef6] h-[6px] rounded-[18px] shrink-0 w-full" />
    </div>
  );
}

function Frame43() {
  return (
    <div className="absolute content-stretch flex gap-[7px] items-center left-[56px] top-[27px]">
      <Star5 />
      <Frame44 />
    </div>
  );
}

function Group60() {
  return (
    <div className="absolute contents left-[45px] top-[18px]">
      <Group45 />
      <Frame43 />
    </div>
  );
}

function Group57() {
  return (
    <div className="absolute contents left-[45px] top-[18px]">
      <Group58 />
      <Group59 />
      <Group60 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="bg-[rgba(99,102,242,0.08)] h-[102px] overflow-clip relative rounded-[12px] shrink-0 w-full">
      <Group57 />
    </div>
  );
}

function Frame46() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start leading-[0] not-italic relative shrink-0 text-[16px] w-full">
      <div className="flex flex-col font-['Product_Sans_Medium:Regular',sans-serif] justify-center relative shrink-0 text-black w-full">
        <p className="leading-[1.5] whitespace-pre-wrap">Agent 5</p>
      </div>
      <div className="flex flex-col font-['Product_Sans:Regular',sans-serif] justify-center relative shrink-0 text-[#818181] w-full">
        <p className="leading-[normal] whitespace-pre-wrap">Summarize key findings from reports</p>
      </div>
    </div>
  );
}

function ArrowRight4() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="ArrowRight">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="ArrowRight">
          <path d={svgPaths.p24132440} fill="var(--fill-0, #6366F2)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame47() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="flex flex-col font-['Product_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#6366f2] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Use agent</p>
      </div>
      <ArrowRight4 />
    </div>
  );
}

function Frame45() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-[263px]">
      <Frame46 />
      <Frame47 />
    </div>
  );
}

function Frame37() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[278px]">
      <Frame38 />
      <Frame45 />
    </div>
  );
}

function Frame36() {
  return (
    <div className="relative rounded-[12px] shrink-0 w-[310px]">
      <div className="content-stretch flex flex-col items-start overflow-clip p-[16px] relative rounded-[inherit] w-full">
        <Frame37 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.12)] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Group34() {
  return (
    <div className="absolute contents inset-[102.04%_49%_-16.18%_37.35%]">
      <div className="absolute inset-[102.04%_53.91%_-6.51%_37.35%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.2892 4.55422">
          <path d={svgPaths.p2e35900} fill="var(--fill-0, #B4DAFF)" id="Rectangle 5617" />
        </svg>
      </div>
      <div className="absolute inset-[111.72%_49%_-16.18%_37.35%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 37.9518 4.55422">
          <path d={svgPaths.p35948980} fill="var(--fill-0, #DFEAFB)" id="Rectangle 5618" />
        </svg>
      </div>
    </div>
  );
}

function Group14() {
  return (
    <div className="absolute contents inset-[12.75%_38.9%_57.49%_34.89%]" data-name="Group">
      <div className="absolute inset-[12.75%_38.9%_57.49%_34.89%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 72.8675 30.3614">
          <path d={svgPaths.p767d000} fill="var(--fill-0, #6366F2)" id="Rectangle 5616" />
        </svg>
      </div>
    </div>
  );
}

function Group36() {
  return (
    <div className="absolute contents inset-[20.93%_49%_64.93%_37.35%]">
      <div className="absolute inset-[20.93%_53.91%_74.6%_37.35%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.2892 4.55422">
          <path d={svgPaths.p2e35900} fill="var(--fill-0, #BCBEF6)" id="Rectangle 5617" />
        </svg>
      </div>
      <div className="absolute inset-[30.6%_49%_64.93%_37.35%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 37.9518 4.55422">
          <path d={svgPaths.p35948980} fill="var(--fill-0, white)" id="Rectangle 5618" />
        </svg>
      </div>
    </div>
  );
}

function Group35() {
  return (
    <div className="absolute contents inset-[12.75%_38.9%_57.49%_34.89%]">
      <Group14 />
      <Group36 />
    </div>
  );
}

function Group62() {
  return (
    <div className="absolute contents inset-[12.75%_38.9%_-16.18%_34.89%]">
      <Group34 />
      <Group35 />
    </div>
  );
}

function Group15() {
  return (
    <div className="absolute bottom-[-35.29%] contents left-[33.81%] right-[37.84%] top-1/2" data-name="Group">
      <div className="absolute bottom-[-35.29%] left-[33.81%] right-[37.84%] top-1/2">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 78.7925 87">
          <path d={svgPaths.p10fdb800} fill="url(#paint0_linear_1_411)" id="Rectangle 5615" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_411" x1="39.3962" x2="39.3962" y1="0" y2="87">
              <stop stopColor="white" />
              <stop offset="1" stopColor="#F3F3F3" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Group37() {
  return (
    <div className="absolute contents inset-[62.07%_48.77%_22.64%_36.47%]">
      <div className="absolute inset-[62.07%_54.08%_33.1%_36.47%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.2642 4.92453">
          <path d={svgPaths.p1423ad80} fill="var(--fill-0, #6366F2)" fillOpacity="0.2" id="Rectangle 5617" />
        </svg>
      </div>
      <div className="absolute inset-[72.53%_48.77%_22.64%_36.47%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.0377 4.92453">
          <path d={svgPaths.p19592380} fill="var(--fill-0, #6366F2)" fillOpacity="0.4" id="Rectangle 5618" />
        </svg>
      </div>
    </div>
  );
}

function Group38() {
  return (
    <div className="absolute contents inset-[83.8%_48.77%_0.92%_36.47%]">
      <div className="absolute inset-[83.8%_54.08%_11.38%_36.47%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.2642 4.92453">
          <path d={svgPaths.p1423ad80} fill="var(--fill-0, #6366F2)" fillOpacity="0.2" id="Rectangle 5617" />
        </svg>
      </div>
      <div className="absolute inset-[94.26%_48.77%_0.92%_36.47%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.0377 4.92453">
          <path d={svgPaths.p19592380} fill="var(--fill-0, #6366F2)" fillOpacity="0.4" id="Rectangle 5618" />
        </svg>
      </div>
    </div>
  );
}

function Group39() {
  return (
    <div className="absolute contents inset-[105.52%_48.77%_-20.81%_36.47%]">
      <div className="absolute inset-[105.52%_54.08%_-10.35%_36.47%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.2642 4.92453">
          <path d={svgPaths.p1423ad80} fill="var(--fill-0, #6366F2)" fillOpacity="0.2" id="Rectangle 5617" />
        </svg>
      </div>
      <div className="absolute inset-[115.98%_48.77%_-20.81%_36.47%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 41.0377 4.92453">
          <path d={svgPaths.p19592380} fill="var(--fill-0, #6366F2)" fillOpacity="0.4" id="Rectangle 5618" />
        </svg>
      </div>
    </div>
  );
}

function Group63() {
  return (
    <div className="absolute bottom-[-35.29%] contents left-[33.81%] right-[37.84%] top-1/2">
      <Group15 />
      <Group37 />
      <Group38 />
      <Group39 />
    </div>
  );
}

function Group61() {
  return (
    <div className="absolute contents inset-[12.75%_37.84%_-35.29%_33.81%]">
      <Group62 />
      <Group63 />
    </div>
  );
}

function Frame50() {
  return (
    <div className="bg-[rgba(99,102,242,0.08)] h-[102px] overflow-clip relative rounded-[12px] shrink-0 w-full">
      <Group61 />
    </div>
  );
}

function Frame52() {
  return (
    <div className="content-stretch flex flex-col gap-px items-start leading-[0] not-italic relative shrink-0 text-[16px] w-full">
      <div className="flex flex-col font-['Product_Sans_Medium:Regular',sans-serif] justify-center relative shrink-0 text-black w-full">
        <p className="leading-[1.5] whitespace-pre-wrap">Agent 6</p>
      </div>
      <div className="flex flex-col font-['Product_Sans:Regular',sans-serif] justify-center relative shrink-0 text-[#818181] w-full">
        <p className="leading-[normal] whitespace-pre-wrap">Generate custom reports with AI</p>
      </div>
    </div>
  );
}

function ArrowRight5() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="ArrowRight">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="ArrowRight">
          <path d={svgPaths.p24132440} fill="var(--fill-0, #6366F2)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame53() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="flex flex-col font-['Product_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#6366f2] text-[16px] whitespace-nowrap">
        <p className="leading-[normal]">Use agent</p>
      </div>
      <ArrowRight5 />
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-[263px]">
      <Frame52 />
      <Frame53 />
    </div>
  );
}

function Frame49() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[278px]">
      <Frame50 />
      <Frame51 />
    </div>
  );
}

function Frame48() {
  return (
    <div className="relative rounded-[12px] shrink-0 w-[310px]">
      <div className="content-stretch flex flex-col items-start overflow-clip p-[16px] relative rounded-[inherit] w-full">
        <Frame49 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.12)] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <Frame3 />
      <Frame36 />
      <Frame48 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[294px] top-[101px] w-[962px]">
      <Frame11 />
      <Frame30 />
    </div>
  );
}

export default function MacBookAir() {
  return (
    <div className="bg-white relative size-full" data-name="MacBook Air - 1">
      <Nav />
      <Header1 />
      <Frame13 />
    </div>
  );
}