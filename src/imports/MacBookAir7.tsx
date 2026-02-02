import svgPaths from "./svg-uispfl98xi";
import imgImage3 from "figma:asset/2840b31b6b695ceceb345260bed7f08c43dd7624.png";
import imgKpmgIconJpeg from "figma:asset/4226bc1785b4b3ecde8c5c086703fa93a3d64909.png";

function ArrowClockwise() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="ArrowClockwise">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="ArrowClockwise">
          <path d={svgPaths.p8abf300} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame10() {
  return (
    <div className="bg-[#6366f2] content-stretch flex gap-[8px] items-center justify-center p-[12px] relative rounded-[12px] shrink-0 w-[132px]">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.12)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <ArrowClockwise />
      <p className="font-['Product_Sans_Medium:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-center text-white">Run again</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="-translate-x-1/2 absolute bg-white content-stretch flex flex-col h-[74px] items-end justify-center left-[calc(50%+44px)] px-[24px] py-[20px] shadow-[30px_-4px_20px_0px_rgba(0,0,0,0.1)] top-[758px] w-[1192px]">
      <Frame10 />
    </div>
  );
}

function Header() {
  return (
    <div className="relative shrink-0 w-full" data-name="Header">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center px-[24px] py-[16px] relative w-full">
          <div className="h-[42px] relative shrink-0 w-[40px]" data-name="image 3">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img alt="" className="absolute h-[101.19%] left-0 max-w-none top-[-0.6%] w-[425%]" src={imgImage3} />
            </div>
          </div>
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

function Content1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Content">
      <Frame />
    </div>
  );
}

function User() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center overflow-clip px-[12px] py-[10px] relative rounded-[8px] shadow-[0px_4px_8px_-5px_rgba(0,0,0,0.15),0px_0px_0px_1px_#e5e5e5] shrink-0 w-[52px]" data-name="User">
      <Content1 />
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
    <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-name="Item">
      <HomeLine />
    </div>
  );
}

function Group() {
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
      <Group />
    </div>
  );
}

function Item1() {
  return (
    <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-name="Item">
      <HugeiconsWorkflowCircle />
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
    <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-name="Item">
      <Wallet />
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
    <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-name="Item">
      <Switch />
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

function Link() {
  return (
    <div className="bg-white content-stretch flex items-center px-[12px] py-[10px] relative rounded-[8px] shrink-0" data-name="Link">
      <RiAiAgentLine />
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
    <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-name="Item">
      <Newspaper />
    </div>
  );
}

function Menu1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-name="Menu">
      <Item />
      <Item1 />
      <Item2 />
      <Item3 />
      <Link />
      <Item4 />
    </div>
  );
}

function Menu() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Menu">
      <Menu1 />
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
    <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-name="Item">
      <Settings />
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
    <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-name="Item">
      <Bell />
    </div>
  );
}

function HelpCircle() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="help-circle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_25_391)" id="help-circle">
          <path d={svgPaths.p11186500} id="Icon" stroke="var(--stroke-0, #737373)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_25_391">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Item7() {
  return (
    <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[8px] relative rounded-[8px] shrink-0" data-name="Item">
      <HelpCircle />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0">
      <Item5 />
      <Item6 />
      <Item7 />
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-center min-h-px min-w-px px-[16px] py-[20px] relative" data-name="Content">
      <User />
      <Menu />
      <Frame2 />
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
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[12px] items-center justify-center px-[24px] py-[16px] relative w-full">
          <Frame1 />
        </div>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <div className="absolute bg-[#fafafa] content-stretch flex flex-col h-[832px] items-center justify-center left-0 top-0" data-name="Nav">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-r border-solid inset-0 pointer-events-none" />
      <Header />
      <Content />
      <Footer />
    </div>
  );
}

function Search1() {
  return (
    <div className="absolute inset-[11.58%_10.24%_8.33%_11.57%]" data-name="Search">
      <div className="absolute inset-[-4.68%_-4.8%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.7097 14.0146">
          <g id="Search">
            <circle cx="6.59237" cy="6.59237" id="Ellipse_739" r="5.99237" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
            <path d={svgPaths.p3d8c4c00} id="Line_181" stroke="var(--stroke-0, #0A0A0A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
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
    <div className="absolute bg-white content-stretch flex items-center px-[24px] py-[16px] right-[-2px] top-0 w-[1194px]" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center self-stretch">
        <SearchBar />
      </div>
    </div>
  );
}

function WeuiArrowFilled() {
  return (
    <div className="h-[16px] relative shrink-0 w-[8px]" data-name="weui:arrow-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 16">
        <g id="weui:arrow-filled">
          <path clipRule="evenodd" d={svgPaths.p2889ede0} fill="var(--fill-0, #667085)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <WeuiArrowFilled />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[8px] h-[21px] items-center relative shrink-0 w-full">
      <p className="font-['Product_Sans:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#667085] text-[12px] text-center">Agents</p>
      <Frame4 />
      <p className="font-['Product_Sans:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#101828] text-[12px] text-center">Automated Auditor</p>
    </div>
  );
}

function Frame48() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="bg-[#c80000] relative rounded-[100px] shrink-0 size-[12px]">
        <div aria-hidden="true" className="absolute border-0 border-[#710101] border-solid inset-0 pointer-events-none rounded-[100px]" />
      </div>
      <div className="flex flex-col font-['Product_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(0,0,0,0.4)] whitespace-nowrap">
        <p className="leading-[1.5]">Critical</p>
      </div>
    </div>
  );
}

function Frame49() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="bg-[#ffab02] relative rounded-[100px] shrink-0 size-[12px]">
        <div aria-hidden="true" className="absolute border-0 border-[#de9607] border-solid inset-0 pointer-events-none rounded-[100px]" />
      </div>
      <div className="flex flex-col font-['Product_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(0,0,0,0.4)] whitespace-nowrap">
        <p className="leading-[1.5]">Warning</p>
      </div>
    </div>
  );
}

function Frame50() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="bg-[#6366f2] relative rounded-[100px] shrink-0 size-[12px]">
        <div aria-hidden="true" className="absolute border-0 border-[#0004a8] border-solid inset-0 pointer-events-none rounded-[100px]" />
      </div>
      <div className="flex flex-col font-['Product_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(0,0,0,0.4)] whitespace-nowrap">
        <p className="leading-[1.5]">Resolved</p>
      </div>
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="bg-[#50b305] rounded-[100px] shrink-0 size-[12px]" />
      <div className="flex flex-col font-['Product_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(0,0,0,0.4)] whitespace-nowrap">
        <p className="leading-[1.5]">Success</p>
      </div>
    </div>
  );
}

function Frame52() {
  return (
    <div className="content-stretch flex gap-[20px] items-center relative shrink-0">
      <Frame48 />
      <Frame49 />
      <Frame50 />
      <Frame51 />
    </div>
  );
}

function Frame53() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[627px]">
      <div className="flex flex-col font-['Product_Sans_Medium:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-black w-[185px]">
        <p className="leading-[1.5] whitespace-pre-wrap">Finance Auditor</p>
      </div>
      <Frame52 />
    </div>
  );
}

function Frame54() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[20px] top-[13px]">
      <Frame5 />
      <Frame53 />
    </div>
  );
}

function Clock() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Clock">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Clock">
          <path d={svgPaths.p383a7800} fill="var(--fill-0, #737373)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame8() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center justify-center p-[12px] relative rounded-[12px] shrink-0">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.12)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <Clock />
      <p className="font-['Product_Sans_Medium:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-black text-center">Audit History</p>
    </div>
  );
}

function Frame11() {
  return (
    <div className="absolute content-stretch flex items-center left-[1037px] top-[20px]">
      <Frame8 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute border-[#e5e5e5] border-b border-solid h-[90px] left-[88px] overflow-clip top-[69px] w-[1192px]" style={{ backgroundImage: "linear-gradient(263.795deg, rgba(227, 228, 255, 0.97) 0%, rgba(255, 255, 255, 0.97) 100%)" }}>
      <Frame54 />
      <Frame11 />
    </div>
  );
}

function Frame41() {
  return (
    <div className="bg-[#f8f8f8] content-stretch flex flex-col h-[26px] items-center justify-center p-[10px] relative rounded-[8px] shrink-0 w-[62px]">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col font-['Product_Sans_Medium:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#c80000] text-[12px] text-right whitespace-nowrap">
        <p className="leading-[1.5]">1 issue</p>
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Product_Sans_Medium:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[16px] text-black">Slide 1</p>
      <Frame41 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.12)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[12px] relative w-full">
        <Frame12 />
      </div>
    </div>
  );
}

function Frame42() {
  return (
    <div className="bg-[#f8f8f8] content-stretch flex flex-col h-[26px] items-center justify-center p-[10px] relative rounded-[8px] shrink-0 w-[62px]">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col font-['Product_Sans_Medium:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#c80000] text-[12px] text-right whitespace-nowrap">
        <p className="leading-[1.5]">1 issue</p>
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Product_Sans_Medium:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[16px] text-black">Slide 2</p>
      <Frame42 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.12)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[12px] relative w-full">
        <Frame13 />
      </div>
    </div>
  );
}

function Frame43() {
  return (
    <div className="bg-[#f8f8f8] content-stretch flex flex-col h-[26px] items-center justify-center p-[10px] relative rounded-[8px] shrink-0 w-[62px]">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col font-['Product_Sans_Medium:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#feaa03] text-[12px] text-right whitespace-nowrap">
        <p className="leading-[1.5]">1 issue</p>
      </div>
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Product_Sans_Medium:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[16px] text-black">Slide 3</p>
      <Frame43 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.12)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[12px] relative w-full">
        <Frame16 />
      </div>
    </div>
  );
}

function Frame44() {
  return (
    <div className="bg-[#f8f8f8] content-stretch flex flex-col h-[26px] items-center justify-center p-[10px] relative rounded-[8px] shrink-0 w-[62px]">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col font-['Product_Sans_Medium:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#c80000] text-[12px] text-right whitespace-nowrap">
        <p className="leading-[1.5]">1 issue</p>
      </div>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Product_Sans_Medium:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[16px] text-black">Slide 4</p>
      <Frame44 />
    </div>
  );
}

function Frame47() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <p className="font-['Product_Sans_Medium:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-black">{`Issue #12 `}</p>
    </div>
  );
}

function Frame46() {
  return (
    <div className="relative shrink-0 size-[6px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
        <g id="Frame 1437257372">
          <circle cx="3" cy="3" fill="var(--fill-0, #C80000)" id="Ellipse 86" r="3" />
        </g>
      </svg>
    </div>
  );
}

function Frame55() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <Frame46 />
      <p className="font-['Product_Sans:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-[rgba(0,0,0,0.64)]">Mismatch</p>
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame47 />
      <Frame55 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame18 />
    </div>
  );
}

function Frame24() {
  return (
    <div className="bg-[rgba(0,0,0,0.04)] relative rounded-[8px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.12)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col gap-[10px] items-start p-[12px] relative w-full">
        <Frame17 />
        <Frame19 />
      </div>
    </div>
  );
}

function Frame45() {
  return (
    <div className="bg-[#f8f8f8] content-stretch flex flex-col h-[26px] items-center justify-center p-[10px] relative rounded-[8px] shrink-0 w-[62px]">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col font-['Product_Sans_Medium:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#50b305] text-[12px] text-right whitespace-nowrap">
        <p className="leading-[1.5]">0 issues</p>
      </div>
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Product_Sans_Medium:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[16px] text-black">Slide 5</p>
      <Frame45 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.12)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[12px] relative w-full">
        <Frame21 />
      </div>
    </div>
  );
}

function Frame56() {
  return (
    <div className="bg-[#f8f8f8] content-stretch flex flex-col h-[26px] items-center justify-center p-[10px] relative rounded-[8px] shrink-0 w-[62px]">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col font-['Product_Sans_Medium:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#c80000] text-[12px] text-right whitespace-nowrap">
        <p className="leading-[1.5]">1 issue</p>
      </div>
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Product_Sans_Medium:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[16px] text-black">Slide 6</p>
      <Frame56 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.12)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[12px] relative w-full">
        <Frame23 />
      </div>
    </div>
  );
}

function Frame58() {
  return (
    <div className="bg-[#f8f8f8] content-stretch flex flex-col h-[26px] items-center justify-center p-[10px] relative rounded-[8px] shrink-0 w-[62px]">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col font-['Product_Sans_Medium:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#feaa03] text-[12px] text-right whitespace-nowrap">
        <p className="leading-[1.5]">1 issue</p>
      </div>
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Product_Sans_Medium:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[16px] text-black">Slide 7</p>
      <Frame58 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.12)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[12px] relative w-full">
        <Frame27 />
      </div>
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <p className="font-['Product_Sans:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#737373] text-[14px]">0 issues</p>
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Product_Sans_Medium:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[16px] text-black">Slide 8</p>
      <Frame30 />
    </div>
  );
}

function Frame28() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.12)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[12px] relative w-full">
        <Frame29 />
      </div>
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <p className="font-['Product_Sans:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#737373] text-[14px]">0 issues</p>
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Product_Sans_Medium:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[16px] text-black">Slide 8</p>
      <Frame33 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="bg-white relative rounded-[8px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.12)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col items-start p-[12px] relative w-full">
        <Frame32 />
      </div>
    </div>
  );
}

function Frame57() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[12px] items-start left-1/2 top-[120px] w-[222px]">
      <Frame25 />
      <Frame14 />
      <Frame15 />
      <Frame24 />
      <Frame20 />
      <Frame22 />
      <Frame26 />
      <Frame28 />
      <Frame31 />
    </div>
  );
}

function Frame34() {
  return <div className="absolute bg-[rgba(0,0,0,0.08)] h-[180px] left-[244px] rounded-[16px] top-[54px] w-[6px]" />;
}

function Frame35() {
  return <div className="absolute bg-[rgba(0,0,0,0.08)] h-[95px] left-[244px] rounded-[16px] top-[54px] w-[6px]" />;
}

function Group1() {
  return (
    <div className="absolute contents left-[244px] top-[54px]">
      <Frame34 />
      <Frame35 />
    </div>
  );
}

function Control() {
  return (
    <div className="bg-[rgba(0,0,0,0.05)] content-stretch flex flex-col items-center justify-center opacity-0 overflow-clip p-[10px] relative rounded-[8px] shrink-0 size-[32px]" data-name="Control">
      <p className="font-['Product_Sans_Medium:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-black text-center">50</p>
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Product_Sans_Medium:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-black">{`Issues found `}</p>
      <Control />
    </div>
  );
}

function Control1() {
  return (
    <div className="bg-[rgba(0,0,0,0.05)] content-stretch flex flex-col items-center justify-center overflow-clip p-[4px] relative rounded-[8px] shrink-0 size-[24px]" data-name="Control">
      <p className="font-['Product_Sans_Medium:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] text-black text-center">50</p>
    </div>
  );
}

function Frame67() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="flex flex-col font-['Product_Sans_Medium:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black text-right whitespace-nowrap">
        <p className="leading-[1.5]">All issues</p>
      </div>
      <Control1 />
    </div>
  );
}

function CaretDown() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="CaretDown">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="CaretDown">
          <path d={svgPaths.p340b3080} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Chip() {
  return (
    <div className="h-[32px] relative rounded-[8px] shrink-0 w-full" data-name="Chip">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.12)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[8px] relative size-full">
          <Frame67 />
          <CaretDown />
        </div>
      </div>
    </div>
  );
}

function Frame60() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Chip />
    </div>
  );
}

function Frame59() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-start left-[16px] top-[12px] w-[223px]">
      <Frame39 />
      <Frame60 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute bg-white h-[673px] left-[88px] overflow-clip shadow-[3px_0px_12px_0px_rgba(0,0,0,0.1)] top-[159px] w-[254px]">
      <Frame57 />
      <Group1 />
      <Frame59 />
      <div className="absolute h-0 left-[16px] top-[104px] w-[222px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 222 1">
            <line id="Line 6" stroke="var(--stroke-0, black)" strokeOpacity="0.12" x2="222" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame36() {
  return (
    <div className="absolute content-stretch flex h-[48px] items-center justify-center left-[280px] p-[10px] top-[421px]">
      <p className="[text-decoration-skip-ink:none] decoration-solid font-['Inria_Sans:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#c80000] text-[32px] text-center underline">$50,000,000</p>
    </div>
  );
}

function Frame37() {
  return (
    <div className="absolute bg-[#c80000] content-stretch flex flex-col items-center justify-center left-[464px] p-[10px] rounded-[6px] size-[24px] top-[409px]">
      <p className="font-['Product_Sans_Medium:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[14px] text-center text-white w-full whitespace-pre-wrap">1</p>
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute bg-gradient-to-b from-[rgba(255,255,255,0.07)] h-[599px] left-[342px] overflow-x-clip overflow-y-auto to-[110.6%] to-[rgba(249,195,0,0.07)] top-[159px] w-[918px]">
      <p className="-translate-x-1/2 absolute font-['Inria_Sans:Regular',sans-serif] leading-[normal] left-[457px] not-italic text-[36px] text-black text-center top-[57px]">Revenue Summary</p>
      <p className="-translate-x-1/2 absolute font-['Inria_Sans:Regular',sans-serif] leading-[normal] left-[170px] not-italic text-[32px] text-black text-center top-[426px]">{`Total Revenue: `}</p>
      <p className="absolute font-['Inria_Sans:Regular',sans-serif] leading-[normal] left-[70px] not-italic text-[32px] text-black top-[481px] w-[387px] whitespace-pre-wrap">Growth: 12% YoY</p>
      <Frame36 />
      <p className="absolute font-['Inria_Sans:Regular',sans-serif] leading-[normal] left-[44px] not-italic text-[20px] text-black top-[133px] w-[825px] whitespace-pre-wrap">We have reviewed the Company’s revenue for the financial year ended [FY YEAR]. The revenue figures included in this report have been derived from the Company’s financial records and are presented in accordance with applicable accounting and reporting standards. This summary is intended to provide stakeholders with a clear view of revenue trends, key performance drivers, and comparative performance against prior periods.</p>
      <Frame37 />
    </div>
  );
}

function Frame71() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col font-['Product_Sans_Medium:Regular',sans-serif] gap-[4px] items-start justify-center leading-[normal] min-h-px min-w-px not-italic relative">
      <p className="min-w-full relative shrink-0 text-[20px] text-black w-[min-content] whitespace-pre-wrap">Audit completed</p>
      <p className="relative shrink-0 text-[14px] text-[rgba(0,0,0,0.6)]">we found following discrepancies</p>
    </div>
  );
}

function X() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="X">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="X">
          <path d={svgPaths.p36cfcf00} fill="var(--fill-0, black)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame72() {
  return (
    <div className="content-stretch flex gap-[16px] items-start justify-center relative shrink-0 w-full">
      <Frame71 />
      <X />
    </div>
  );
}

function Frame68() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-[92.5px]">
      <div className="bg-[#c80000] relative rounded-[100px] shrink-0 size-[12px]">
        <div aria-hidden="true" className="absolute border-0 border-[#710101] border-solid inset-0 pointer-events-none rounded-[100px]" />
      </div>
      <div className="flex flex-col font-['Product_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(0,0,0,0.8)] whitespace-nowrap">
        <p className="leading-[1.5]">Critical</p>
      </div>
    </div>
  );
}

function Frame40() {
  return (
    <div className="bg-[#feeff2] content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[8px] shrink-0 size-[26px]">
      <div aria-hidden="true" className="absolute border border-[rgba(200,0,0,0.16)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col font-['Product_Sans_Medium:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#c80000] text-[12px] text-right whitespace-nowrap">
        <p className="leading-[1.5]">2</p>
      </div>
    </div>
  );
}

function Frame62() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame68 />
      <Frame40 />
    </div>
  );
}

function Frame69() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="bg-[#ffab02] relative rounded-[100px] shrink-0 size-[12px]">
        <div aria-hidden="true" className="absolute border-0 border-[#de9607] border-solid inset-0 pointer-events-none rounded-[100px]" />
      </div>
      <div className="flex flex-col font-['Product_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(0,0,0,0.8)] whitespace-nowrap">
        <p className="leading-[1.5]">Warning</p>
      </div>
    </div>
  );
}

function Frame64() {
  return (
    <div className="bg-[#fff3dc] content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[8px] shrink-0 size-[26px]">
      <div aria-hidden="true" className="absolute border border-[rgba(255,171,2,0.4)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col font-['Product_Sans_Medium:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#feaa03] text-[12px] text-right whitespace-nowrap">
        <p className="leading-[1.5]">1</p>
      </div>
    </div>
  );
}

function Frame63() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame69 />
      <Frame64 />
    </div>
  );
}

function Frame70() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0">
      <div className="bg-[#50b305] rounded-[100px] shrink-0 size-[12px]" />
      <div className="flex flex-col font-['Product_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(0,0,0,0.8)] whitespace-nowrap">
        <p className="leading-[1.5]">Success</p>
      </div>
    </div>
  );
}

function Frame66() {
  return (
    <div className="bg-[rgba(80,179,5,0.08)] content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[8px] shrink-0 size-[26px]">
      <div aria-hidden="true" className="absolute border border-[rgba(80,179,5,0.4)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col font-['Product_Sans_Medium:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#50b305] text-[12px] text-right whitespace-nowrap">
        <p className="leading-[1.5]">67</p>
      </div>
    </div>
  );
}

function Frame65() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <Frame70 />
      <Frame66 />
    </div>
  );
}

function Frame61() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start justify-center relative shrink-0 w-full">
      <Frame62 />
      <Frame63 />
      <Frame65 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="-translate-x-1/2 absolute bg-white content-stretch flex flex-col gap-[20px] items-center justify-center left-[calc(50%+485px)] p-[24px] rounded-[12px] shadow-[0px_1px_12px_0px_rgba(0,0,0,0.1)] top-[14px] w-[280px]">
      <Frame72 />
      <Frame61 />
    </div>
  );
}

export default function MacBookAir() {
  return (
    <div className="bg-[#f8f8f8] relative size-full" data-name="MacBook Air - 7">
      <Frame6 />
      <Nav />
      <Header1 />
      <Frame3 />
      <Frame9 />
      <Frame7 />
      <Frame38 />
    </div>
  );
}