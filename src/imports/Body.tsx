import imgProfile from "figma:asset/0bfe0202c22e63e63fb6d28211ff2c051c888d2f.png";
import imgImage from "figma:asset/4da0351d8c5faed7d81be3b9c3ae31799748da7a.png";

function Container() {
  return (
    <div className="absolute h-[1024px] left-0 overflow-clip top-0 w-[1440px]" data-name="Container">
      <div className="absolute bg-[rgba(255,215,0,0.05)] blur-[60px] filter right-[-72px] rounded-[9999px] size-[500px] top-[-102.39px]" data-name="Overlay+Blur" />
      <div className="absolute bg-[rgba(30,58,138,0.1)] blur-[60px] bottom-[-102.39px] filter left-[-72px] rounded-[9999px] size-[600px]" data-name="Overlay+Blur" />
    </div>
  );
}

function BodyPaints() {
  return <div className="absolute bg-[#050505] inset-0" data-name="Body paints" />;
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_6_Free:Black',sans-serif] justify-center leading-[0] not-italic relative shrink-0 size-[20px] text-[20px] text-black">
        <p className="leading-[20px]"></p>
      </div>
    </div>
  );
}

function BackgroundShadow() {
  return (
    <div className="box-border content-stretch flex items-center justify-center overflow-clip relative rounded-[12px] shadow-[0px_10px_15px_-3px_rgba(255,215,0,0.2),0px_4px_6px_-4px_rgba(255,215,0,0.2)] shrink-0 size-[40px]" data-name="Background+Shadow">
      <Container1 />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 1">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-white tracking-[-0.45px] w-[95.78px]">
        <p className="leading-[28px]">
          Nexus<span className="font-['Inter:Bold',sans-serif] font-bold not-italic text-[gold]">Bank</span>
        </p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-400 w-[123.31px]">
        <p className="leading-[16px]">Enterprise Dashboard</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Heading />
      <Container2 />
    </div>
  );
}

function Container4() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[12px] items-center relative">
        <BackgroundShadow />
        <Container3 />
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="relative shrink-0 w-[582px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-[582px]">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[17px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-gray-500 w-[489px]">
          <p className="leading-[normal]">{`Ask Nexus AI: 'Transfer $500 to Marketing' or 'Analyze spending trends'...`}</p>
        </div>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="bg-[rgba(18,18,18,0.5)] relative rounded-[16px] shrink-0 w-full" data-name="Input">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex flex-col items-start pb-[17px] pl-[41px] pr-[49px] pt-[16px] relative w-full">
          <Container5 />
        </div>
      </div>
      <div className="absolute inset-0 pointer-events-none shadow-[0px_2px_4px_1px_inset_rgba(0,0,0,0.05)]" />
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute bottom-0 box-border content-stretch flex items-center left-0 pl-[16px] pr-0 py-0 top-0" data-name="Container">
      <div className="bg-[gold] rounded-[9999px] shrink-0 size-[8px]" data-name="Background" />
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex items-start justify-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_6_Free:Black',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-gray-400 w-[12px]">
        <p className="leading-[16px]"></p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="box-border content-stretch flex flex-col items-center justify-center p-[8px] relative shrink-0" data-name="Button">
      <Container7 />
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex items-start justify-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_6_Free:Black',sans-serif] justify-center leading-[0] not-italic relative shrink-0 size-[16px] text-[16px] text-[gold] text-center">
        <p className="leading-[16px]"></p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="box-border content-stretch flex flex-col items-center justify-center p-[8px] relative shrink-0" data-name="Button">
      <Container8 />
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute bottom-0 box-border content-stretch flex items-center pl-0 pr-[12px] py-0 right-0 top-0" data-name="Container">
      <Button />
      <Button1 />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Input />
      <Container6 />
      <Container9 />
    </div>
  );
}

function Margin() {
  return (
    <div className="max-w-[704px] relative shrink-0 w-[704px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start max-w-inherit px-[16px] py-0 relative w-[704px]">
        <Container10 />
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Font_Awesome_6_Free:Black',sans-serif] h-[14px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-gray-300 w-[10.5px]">
          <p className="leading-[14px]"></p>
        </div>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-gray-300 w-[51.28px]">
          <p className="leading-[20px]">Deposit</p>
        </div>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#121212] box-border content-stretch flex gap-[8px] items-center px-[17px] py-[11px] relative rounded-[12px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <Container11 />
      <Container12 />
    </div>
  );
}

function Container13() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Font_Awesome_6_Free:Black',sans-serif] h-[14px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-gray-300 w-[10.5px]">
          <p className="leading-[14px]"></p>
        </div>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-gray-300 w-[64.34px]">
          <p className="leading-[20px]">Withdraw</p>
        </div>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-[#121212] box-border content-stretch flex gap-[8px] items-center px-[17px] py-[11px] relative rounded-[12px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <Container13 />
      <Container14 />
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_6_Free:Black',sans-serif] h-[14px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center w-[12.25px]">
        <p className="leading-[14px]">+</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center w-[92.11px]">
        <p className="leading-[20px]">New Transfer</p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="bg-[gold] box-border content-stretch flex gap-[8px] items-center overflow-clip px-[20px] py-[10px] relative rounded-[12px] shadow-[0px_10px_15px_-3px_rgba(255,215,0,0.1),0px_4px_6px_-4px_rgba(255,215,0,0.1)] shrink-0" data-name="Button">
      <Container15 />
      <Container16 />
    </div>
  );
}

function Profile() {
  return (
    <div className="opacity-90 relative rounded-[9999px] shrink-0 size-[38px]" data-name="Profile">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid box-border inset-0 overflow-hidden pointer-events-none rounded-[9999px]">
        <img alt="" className="absolute h-[150%] left-0 max-w-none top-[-25%] w-full" src={imgProfile} />
      </div>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[38px]" />
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#121212] box-border content-stretch flex items-center justify-center p-px relative rounded-[9999px] shrink-0 size-[40px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <Profile />
      <div className="absolute bg-green-500 bottom-px right-px rounded-[9999px] size-[10px]" data-name="Background+Border">
        <div aria-hidden="true" className="absolute border-2 border-[#050505] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[10px]" />
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="box-border content-stretch flex flex-col h-[40px] items-start pl-[8px] pr-0 py-0 relative shrink-0 w-[48px]" data-name="Margin">
      <BackgroundBorder />
    </div>
  );
}

function Container17() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[12px] items-center relative">
        <Button2 />
        <Button3 />
        <Button4 />
        <Margin1 />
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="backdrop-blur-[6px] backdrop-filter bg-[rgba(20,20,20,0.7)] relative shrink-0 w-full z-[2]" data-name="Header">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.08)] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between pl-[25px] pr-[25.02px] py-[17px] relative w-full">
          <Container4 />
          <Margin />
          <Container17 />
        </div>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-400 tracking-[0.6px] uppercase w-[106.19px]">
        <p className="leading-[16px]">Total Balance</p>
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[32px] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-white w-[138.94px]">
        <p className="leading-[32px]">$24,593.00</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-name="Container">
      <Container18 />
      <Heading1 />
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_6_Free:Black',sans-serif] justify-center leading-[0] not-italic relative shrink-0 size-[16px] text-[16px] text-[gold]">
        <p className="leading-[16px]"></p>
      </div>
    </div>
  );
}

function Overlay() {
  return (
    <div className="bg-[rgba(255,255,255,0.05)] content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Overlay">
      <Container20 />
    </div>
  );
}

function Container21() {
  return (
    <div className="relative shrink-0 w-[296.66px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-start justify-between relative w-[296.66px]">
        <Container19 />
        <Overlay />
      </div>
    </div>
  );
}

function Overlay1() {
  return (
    <div className="bg-[rgba(74,222,128,0.1)] box-border content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-name="Overlay">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-green-400 w-[44.47px]">
        <p className="leading-[16px]">+12.5%</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-500 w-[75.56px]">
        <p className="leading-[16px]">vs last month</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Container">
      <Overlay1 />
      <Container22 />
    </div>
  );
}

function Margin2() {
  return (
    <div className="h-[34px] min-h-[24px] relative shrink-0 w-[296.66px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[34px] items-start justify-end min-h-inherit pb-0 pt-[10px] px-0 relative w-[296.66px]">
        <Container23 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="h-[128px] relative rounded-[16px] shrink-0 w-[338.66px]" data-name="Background+Border+Shadow">
      <div className="box-border content-stretch flex flex-col h-[128px] items-start justify-between overflow-clip p-[21px] relative rounded-[inherit] w-[338.66px]">
        <div className="absolute bg-[rgba(255,215,0,0.05)] blur-md filter right-[-31px] rounded-[9999px] size-[96px] top-[-31px]" data-name="Overlay+Blur">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[96px]" />
        </div>
        <Container21 />
        <Margin2 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.2)]" />
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-400 tracking-[0.6px] uppercase w-[135.06px]">
        <p className="leading-[16px]">Monthly Spending</p>
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[32px] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-white w-[112.97px]">
        <p className="leading-[32px]">$4,137.45</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-name="Container">
      <Container24 />
      <Heading3 />
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_6_Free:Black',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-blue-400 w-[18px]">
        <p className="leading-[16px]"></p>
      </div>
    </div>
  );
}

function Overlay2() {
  return (
    <div className="bg-[rgba(255,255,255,0.05)] content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Overlay">
      <Container26 />
    </div>
  );
}

function Container27() {
  return (
    <div className="relative shrink-0 w-[296.67px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-start justify-between relative w-[296.67px]">
        <Container25 />
        <Overlay2 />
      </div>
    </div>
  );
}

function Overlay3() {
  return (
    <div className="bg-[rgba(248,113,113,0.1)] box-border content-stretch flex flex-col items-start px-[8px] py-[4px] relative rounded-[6px] shrink-0" data-name="Overlay">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-red-400 w-[37.23px]">
        <p className="leading-[16px]">-2.4%</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-500 w-[75.56px]">
        <p className="leading-[16px]">vs last month</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Container">
      <Overlay3 />
      <Container28 />
    </div>
  );
}

function Margin3() {
  return (
    <div className="h-[34px] min-h-[24px] relative shrink-0 w-[296.67px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[34px] items-start justify-end min-h-inherit pb-0 pt-[10px] px-0 relative w-[296.67px]">
        <Container29 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow1() {
  return (
    <div className="h-[128px] relative rounded-[16px] shrink-0 w-[338.67px]" data-name="Background+Border+Shadow">
      <div className="box-border content-stretch flex flex-col h-[128px] items-start justify-between overflow-clip p-[21px] relative rounded-[inherit] w-[338.67px]">
        <div className="absolute bg-[rgba(59,130,246,0.05)] blur-md filter right-[-31px] rounded-[9999px] size-[96px] top-[-31px]" data-name="Overlay+Blur">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[96px]" />
        </div>
        <Container27 />
        <Margin3 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.2)]" />
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-400 tracking-[0.6px] uppercase w-[95.34px]">
        <p className="leading-[16px]">Active Cards</p>
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[32px] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-white w-[90.63px]">
        <p className="leading-[32px]">3 Cards</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-name="Container">
      <Container30 />
      <Heading4 />
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_6_Free:Black',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-purple-400 w-[18px]">
        <p className="leading-[16px]"></p>
      </div>
    </div>
  );
}

function Overlay4() {
  return (
    <div className="bg-[rgba(255,255,255,0.05)] content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]" data-name="Overlay">
      <Container32 />
    </div>
  );
}

function Container33() {
  return (
    <div className="relative shrink-0 w-[296.66px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-start justify-between pl-0 pr-[0.01px] py-0 relative w-[296.66px]">
        <Container31 />
        <Overlay4 />
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-400 w-[122.14px]">
        <p className="leading-[16px]">Next payment: Apr 14</p>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Container34 />
    </div>
  );
}

function Margin4() {
  return (
    <div className="h-[34px] min-h-[16px] relative shrink-0 w-[296.66px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[34px] items-start justify-end min-h-inherit pb-0 pt-[18px] px-0 relative w-[296.66px]">
        <Container35 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow2() {
  return (
    <div className="h-[128px] relative rounded-[16px] shrink-0 w-[338.66px]" data-name="Background+Border+Shadow">
      <div className="box-border content-stretch flex flex-col h-[128px] items-start justify-between overflow-clip p-[21px] relative rounded-[inherit] w-[338.66px]">
        <div className="absolute bg-[rgba(168,85,247,0.05)] blur-md filter right-[-30.99px] rounded-[9999px] size-[96px] top-[-31px]" data-name="Overlay+Blur">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[96px]" />
        </div>
        <Container33 />
        <Margin4 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.2)]" />
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex gap-[16px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <BackgroundBorderShadow />
      <BackgroundBorderShadow1 />
      <BackgroundBorderShadow2 />
    </div>
  );
}

function Heading5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 3">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-white w-[168.28px]">
        <p className="leading-[28px]">Portfolio Allocation</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex items-start justify-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_6_Free:Black',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-gray-400 w-[14px]">
        <p className="leading-[16px]"></p>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Button">
      <Container37 />
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Heading5 />
      <Button5 />
    </div>
  );
}

function Margin5() {
  return (
    <div className="absolute box-border content-stretch flex flex-col items-start left-[25px] pb-[24px] pt-0 px-0 right-[25px] top-[25px]" data-name="Margin">
      <Container38 />
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-400 w-[38.58px]">
        <p className="leading-[16px]">Crypto</p>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[32.41px]">
        <p className="leading-[20px]">45%</p>
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start relative">
        <Container39 />
        <Container40 />
      </div>
    </div>
  );
}

function OverlayBorder() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.05)] box-border content-stretch flex gap-[12px] items-center left-0 p-[13px] right-[196.44px] rounded-[12px] top-0" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="bg-[gold] relative rounded-[9999px] shrink-0 size-[12px]" data-name="Background">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[12px]" />
      </div>
      <Container41 />
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-400 w-[38.48px]">
        <p className="leading-[16px]">Stocks</p>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[32.7px]">
        <p className="leading-[20px]">30%</p>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start relative">
        <Container42 />
        <Container43 />
      </div>
    </div>
  );
}

function OverlayBorder1() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.05)] box-border content-stretch flex gap-[12px] items-center left-[196.44px] p-[13px] right-0 rounded-[12px] top-0" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="bg-blue-500 relative rounded-[9999px] shrink-0 size-[12px]" data-name="Background">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[12px]" />
      </div>
      <Container44 />
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-400 w-[20.66px]">
        <p className="leading-[16px]">Fiat</p>
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[28.97px]">
        <p className="leading-[20px]">15%</p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start relative">
        <Container45 />
        <Container46 />
      </div>
    </div>
  );
}

function OverlayBorder2() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.05)] box-border content-stretch flex gap-[12px] items-center left-0 p-[13px] right-[196.44px] rounded-[12px] top-[78px]" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="bg-purple-500 relative rounded-[9999px] shrink-0 size-[12px]" data-name="Background">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[12px]" />
      </div>
      <Container47 />
    </div>
  );
}

function Container48() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-400 w-[38.05px]">
        <p className="leading-[16px]">Others</p>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[29.7px]">
        <p className="leading-[20px]">10%</p>
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start relative">
        <Container48 />
        <Container49 />
      </div>
    </div>
  );
}

function OverlayBorder3() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.05)] box-border content-stretch flex gap-[12px] items-center left-[196.44px] p-[13px] right-0 rounded-[12px] top-[78px]" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="bg-gray-500 relative rounded-[9999px] shrink-0 size-[12px]" data-name="Background">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[12px]" />
      </div>
      <Container50 />
    </div>
  );
}

function Container51() {
  return (
    <div className="h-[140px] relative shrink-0 w-full" data-name="Container">
      <OverlayBorder />
      <OverlayBorder1 />
      <OverlayBorder2 />
      <OverlayBorder3 />
    </div>
  );
}

function Margin6() {
  return (
    <div className="absolute box-border content-stretch flex flex-col items-start left-[25px] pb-0 pt-[24px] px-0 right-[25px] top-[571px]" data-name="Margin">
      <Container51 />
    </div>
  );
}

function Image() {
  return (
    <div className="h-[300px] relative shrink-0 w-[376px]" data-name="image">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgImage} />
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex flex-col h-[300px] items-start relative shrink-0 w-full" data-name="Container">
      <Image />
    </div>
  );
}

function Container53() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-gray-400 w-[72.83px]">
        <p className="leading-[20px]">Total Value</p>
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[32px] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-white w-[101.58px]">
        <p className="leading-[32px]">$84,230</p>
      </div>
    </div>
  );
}

function Container55() {
  return (
    <div className="absolute box-border content-stretch flex flex-col inset-0 items-center justify-center pb-0 pt-[16px] px-0" data-name="Container">
      <Container53 />
      <Container54 />
    </div>
  );
}

function Container56() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[77px_25px_189px_25px] items-center justify-center min-h-[300px]" data-name="Container">
      <Container52 />
      <Container55 />
    </div>
  );
}

function BackgroundBorderShadow3() {
  return (
    <div className="h-full relative rounded-[24px] shrink-0 w-[426.88px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.2)]" />
      <Margin5 />
      <Margin6 />
      <Container56 />
    </div>
  );
}

function Heading6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 3">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-white w-[127.11px]">
        <p className="leading-[28px]">Market Assets</p>
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] box-border content-stretch flex flex-col items-center justify-center px-[12px] py-[6px] relative rounded-[8px] shrink-0" data-name="Button">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white w-[14.56px]">
        <p className="leading-[16px]">All</p>
      </div>
    </div>
  );
}

function Button7() {
  return (
    <div className="box-border content-stretch flex flex-col items-center justify-center px-[12px] py-[6px] relative rounded-[8px] shrink-0" data-name="Button">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-gray-400 w-[52.61px]">
        <p className="leading-[16px]">Favorites</p>
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="Container">
      <Button6 />
      <Button7 />
    </div>
  );
}

function Container58() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between pl-0 pr-[0.01px] py-0 relative w-full">
          <Heading6 />
          <Container57 />
        </div>
      </div>
    </div>
  );
}

function Margin7() {
  return (
    <div className="relative shrink-0 w-[547.13px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start pb-[24px] pt-0 px-0 relative w-[547.13px]">
        <Container58 />
      </div>
    </div>
  );
}

function Cell() {
  return (
    <div className="relative shrink-0 w-[161px]" data-name="Cell">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start pb-[16px] pl-[8px] pr-px pt-px relative w-[161px]">
        <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-500 tracking-[0.6px] uppercase w-[84px]">
          <p className="leading-[16px]">Asset Name</p>
        </div>
      </div>
    </div>
  );
}

function Cell1() {
  return (
    <div className="relative shrink-0 w-[141.77px]" data-name="Cell">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start pb-[16px] pt-px px-px relative w-[141.77px]">
        <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-500 tracking-[0.6px] uppercase w-[42.06px]">
          <p className="leading-[16px]">Value</p>
        </div>
      </div>
    </div>
  );
}

function Cell2() {
  return (
    <div className="relative shrink-0 w-[128.78px]" data-name="Cell">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start pb-[16px] pt-px px-px relative w-[128.78px]">
        <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-500 tracking-[0.6px] uppercase w-[93.13px]">
          <p className="leading-[16px]">US Exchange</p>
        </div>
      </div>
    </div>
  );
}

function Cell3() {
  return (
    <div className="relative shrink-0 w-[115.58px]" data-name="Cell">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-end pb-[16px] pl-px pr-[8px] pt-px relative w-[115.58px]">
        <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-500 text-right tracking-[0.6px] uppercase w-[76.34px]">
          <p className="leading-[16px]">Timestamp</p>
        </div>
      </div>
    </div>
  );
}

function HeaderRow() {
  return (
    <div className="box-border content-stretch flex items-start justify-center mb-[-1px] pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Header → Row">
      <div aria-hidden="true" className="absolute border-[0px_0px_1px] border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none" />
      <Cell />
      <Cell1 />
      <Cell2 />
      <Cell3 />
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_6_Brands:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 size-[14px] text-[14px] text-orange-500">
        <p className="leading-[14px]"></p>
      </div>
    </div>
  );
}

function Overlay5() {
  return (
    <div className="bg-[rgba(249,115,22,0.2)] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-name="Overlay">
      <Container59 />
    </div>
  );
}

function Container60() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[47.39px]">
        <p className="leading-[20px]">Bitcoin</p>
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-500 w-[23.33px]">
        <p className="leading-[16px]">BTC</p>
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Container60 />
      <Container61 />
    </div>
  );
}

function Data() {
  return (
    <div className="relative shrink-0 w-[152px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[12px] items-center relative w-[152px]">
        <Overlay5 />
        <Container62 />
      </div>
    </div>
  );
}

function Data1() {
  return (
    <div className="relative shrink-0 w-[141.77px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start pb-[25px] pt-[24px] px-px relative w-[141.77px]">
        <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[70.28px]">
          <p className="leading-[20px]">0.452 BTC</p>
        </div>
      </div>
    </div>
  );
}

function Container63() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[78.61px]">
        <p className="leading-[20px]">$29,450.00</p>
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-green-400 w-[37.86px]">
        <p className="leading-[16px]">+2.4%</p>
      </div>
    </div>
  );
}

function Data2() {
  return (
    <div className="relative shrink-0 w-[126.78px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start relative w-[126.78px]">
        <Container63 />
        <Container64 />
      </div>
    </div>
  );
}

function Data3() {
  return (
    <div className="relative shrink-0 w-[115.58px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-end pb-[25px] pl-px pr-[8px] pt-[24px] relative w-[115.58px]">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-gray-400 text-right w-[62.39px]">
          <p className="leading-[20px]">10:42 AM</p>
        </div>
      </div>
    </div>
  );
}

function Row() {
  return (
    <div className="mb-[-1px] relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[0px_0px_1px] border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-px items-center justify-center pb-px pl-[8px] pr-[0.01px] pt-0 relative w-full">
          <Data />
          <Data1 />
          <Data2 />
          <Data3 />
        </div>
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_6_Brands:Regular',sans-serif] h-[14px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-purple-400 w-[8.75px]">
        <p className="leading-[14px]"></p>
      </div>
    </div>
  );
}

function Overlay6() {
  return (
    <div className="bg-[rgba(168,85,247,0.2)] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-name="Overlay">
      <Container65 />
    </div>
  );
}

function Container66() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[65.92px]">
        <p className="leading-[20px]">Ethereum</p>
      </div>
    </div>
  );
}

function Container67() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-500 w-[23.89px]">
        <p className="leading-[16px]">ETH</p>
      </div>
    </div>
  );
}

function Container68() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Container66 />
      <Container67 />
    </div>
  );
}

function Data4() {
  return (
    <div className="relative shrink-0 w-[152px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[12px] items-center relative w-[152px]">
        <Overlay6 />
        <Container68 />
      </div>
    </div>
  );
}

function Data5() {
  return (
    <div className="relative shrink-0 w-[141.77px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start pb-[25px] pt-[24px] px-px relative w-[141.77px]">
        <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[68.09px]">
          <p className="leading-[20px]">12.84 ETH</p>
        </div>
      </div>
    </div>
  );
}

function Container69() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[66.98px]">
        <p className="leading-[20px]">$1,840.50</p>
      </div>
    </div>
  );
}

function Container70() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-red-400 w-[35.19px]">
        <p className="leading-[16px]">-0.8%</p>
      </div>
    </div>
  );
}

function Data6() {
  return (
    <div className="relative shrink-0 w-[126.78px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start relative w-[126.78px]">
        <Container69 />
        <Container70 />
      </div>
    </div>
  );
}

function Data7() {
  return (
    <div className="relative shrink-0 w-[115.58px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-end pb-[25px] pl-px pr-[8px] pt-[24px] relative w-[115.58px]">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-gray-400 text-right w-[62.13px]">
          <p className="leading-[20px]">10:38 AM</p>
        </div>
      </div>
    </div>
  );
}

function Row1() {
  return (
    <div className="mb-[-1px] relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[0px_0px_1px] border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-px items-center justify-center pb-px pl-[8px] pr-[0.01px] pt-0 relative w-full">
          <Data4 />
          <Data5 />
          <Data6 />
          <Data7 />
        </div>
      </div>
    </div>
  );
}

function Container71() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_6_Free:Black',sans-serif] justify-center leading-[0] not-italic relative shrink-0 size-[14px] text-[14px] text-blue-400">
        <p className="leading-[14px]"></p>
      </div>
    </div>
  );
}

function Overlay7() {
  return (
    <div className="bg-[rgba(59,130,246,0.2)] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-name="Overlay">
      <Container71 />
    </div>
  );
}

function Container72() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[46.53px]">
        <p className="leading-[20px]">Solana</p>
      </div>
    </div>
  );
}

function Container73() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-500 w-[23.67px]">
        <p className="leading-[16px]">SOL</p>
      </div>
    </div>
  );
}

function Container74() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Container72 />
      <Container73 />
    </div>
  );
}

function Data8() {
  return (
    <div className="relative shrink-0 w-[152px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[12px] items-center relative w-[152px]">
        <Overlay7 />
        <Container74 />
      </div>
    </div>
  );
}

function Data9() {
  return (
    <div className="relative shrink-0 w-[141.77px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start pb-[25px] pt-[24px] px-px relative w-[141.77px]">
        <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[79.67px]">
          <p className="leading-[20px]">450.00 SOL</p>
        </div>
      </div>
    </div>
  );
}

function Container75() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[44.05px]">
        <p className="leading-[20px]">$24.10</p>
      </div>
    </div>
  );
}

function Container76() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-green-400 w-[37.3px]">
        <p className="leading-[16px]">+5.2%</p>
      </div>
    </div>
  );
}

function Data10() {
  return (
    <div className="relative shrink-0 w-[126.78px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start relative w-[126.78px]">
        <Container75 />
        <Container76 />
      </div>
    </div>
  );
}

function Data11() {
  return (
    <div className="relative shrink-0 w-[115.58px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-end pb-[25px] pl-px pr-[8px] pt-[24px] relative w-[115.58px]">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-gray-400 text-right w-[61.8px]">
          <p className="leading-[20px]">09:15 AM</p>
        </div>
      </div>
    </div>
  );
}

function Row2() {
  return (
    <div className="mb-[-1px] relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[0px_0px_1px] border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-px items-center justify-center pb-px pl-[8px] pr-[0.01px] pt-0 relative w-full">
          <Data8 />
          <Data9 />
          <Data10 />
          <Data11 />
        </div>
      </div>
    </div>
  );
}

function Container77() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_6_Free:Black',sans-serif] h-[14px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-green-400 w-[8.75px]">
        <p className="leading-[14px]">$</p>
      </div>
    </div>
  );
}

function Overlay8() {
  return (
    <div className="bg-[rgba(34,197,94,0.2)] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-name="Overlay">
      <Container77 />
    </div>
  );
}

function Container78() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[44.52px]">
        <p className="leading-[20px]">Tether</p>
      </div>
    </div>
  );
}

function Container79() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-500 w-[32.69px]">
        <p className="leading-[16px]">USDT</p>
      </div>
    </div>
  );
}

function Container80() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Container78 />
      <Container79 />
    </div>
  );
}

function Data12() {
  return (
    <div className="relative shrink-0 w-[152px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[12px] items-center relative w-[152px]">
        <Overlay8 />
        <Container80 />
      </div>
    </div>
  );
}

function Data13() {
  return (
    <div className="relative shrink-0 w-[141.77px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start pb-[25px] pt-[24px] px-px relative w-[141.77px]">
        <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[102.72px]">
          <p className="leading-[20px]">5,420.00 USDT</p>
        </div>
      </div>
    </div>
  );
}

function Container81() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[36.81px]">
        <p className="leading-[20px]">$1.00</p>
      </div>
    </div>
  );
}

function Container82() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-500 w-[29.78px]">
        <p className="leading-[16px]">0.0%</p>
      </div>
    </div>
  );
}

function Data14() {
  return (
    <div className="relative shrink-0 w-[126.78px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start relative w-[126.78px]">
        <Container81 />
        <Container82 />
      </div>
    </div>
  );
}

function Data15() {
  return (
    <div className="relative shrink-0 w-[115.58px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-end pb-[25px] pl-px pr-[8px] pt-[24px] relative w-[115.58px]">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-gray-400 text-right w-[65.14px]">
          <p className="leading-[20px]">08:20 AM</p>
        </div>
      </div>
    </div>
  );
}

function Row3() {
  return (
    <div className="mb-[-1px] relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[0px_0px_1px] border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-px items-center justify-center pb-px pl-[8px] pr-[0.01px] pt-0 relative w-full">
          <Data12 />
          <Data13 />
          <Data14 />
          <Data15 />
        </div>
      </div>
    </div>
  );
}

function Container83() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_6_Free:Black',sans-serif] justify-center leading-[0] not-italic relative shrink-0 size-[14px] text-[14px] text-pink-400">
        <p className="leading-[14px]"></p>
      </div>
    </div>
  );
}

function Overlay9() {
  return (
    <div className="bg-[rgba(236,72,153,0.2)] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-name="Overlay">
      <Container83 />
    </div>
  );
}

function Container84() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[60.13px]">
        <p className="leading-[20px]">Polkadot</p>
      </div>
    </div>
  );
}

function Container85() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-500 w-[25.23px]">
        <p className="leading-[16px]">DOT</p>
      </div>
    </div>
  );
}

function Container86() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Container84 />
      <Container85 />
    </div>
  );
}

function Data16() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-[152px]" data-name="Data">
      <Overlay9 />
      <Container86 />
    </div>
  );
}

function Data17() {
  return (
    <div className="box-border content-stretch flex flex-col items-start pb-[24.5px] pt-[24px] px-px relative shrink-0 w-[141.77px]" data-name="Data">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[68.92px]">
        <p className="leading-[20px]">120.5 DOT</p>
      </div>
    </div>
  );
}

function Container87() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[38.25px]">
        <p className="leading-[20px]">$5.35</p>
      </div>
    </div>
  );
}

function Container88() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-red-400 w-[32.97px]">
        <p className="leading-[16px]">-1.2%</p>
      </div>
    </div>
  );
}

function Data18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[126.78px]" data-name="Data">
      <Container87 />
      <Container88 />
    </div>
  );
}

function Data19() {
  return (
    <div className="box-border content-stretch flex flex-col items-end pb-[24.5px] pl-px pr-[8px] pt-[24px] relative shrink-0 w-[115.58px]" data-name="Data">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-gray-400 text-right w-[65.73px]">
        <p className="leading-[20px]">Yesterday</p>
      </div>
    </div>
  );
}

function Row4() {
  return (
    <div className="mb-[-1px] relative shrink-0 w-full" data-name="Row">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-px items-center justify-center pl-[8px] pr-[0.01px] py-0 relative w-full">
          <Data16 />
          <Data17 />
          <Data18 />
          <Data19 />
        </div>
      </div>
    </div>
  );
}

function Body() {
  return (
    <div className="box-border content-stretch flex flex-col items-start mb-[-1px] pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Body">
      <Row />
      <Row1 />
      <Row2 />
      <Row3 />
      <Row4 />
    </div>
  );
}

function Table() {
  return (
    <div className="relative shrink-0 w-[547.13px]" data-name="Table">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start overflow-clip pb-px pt-0 px-0 relative rounded-[inherit] w-[547.13px]">
        <HeaderRow />
        <Body />
      </div>
    </div>
  );
}

function Container89() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_6_Free:Black',sans-serif] h-[14px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[gold] text-center w-[12.25px]">
        <p className="leading-[14px]"></p>
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Button">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[gold] text-center w-[101.17px]">
        <p className="leading-[20px]">View All Assets</p>
      </div>
      <Container89 />
    </div>
  );
}

function Container90() {
  return (
    <div className="box-border content-stretch flex items-start justify-center pb-0 pt-[16px] px-0 relative shrink-0 w-full" data-name="Container">
      <Button8 />
    </div>
  );
}

function Margin8() {
  return (
    <div className="h-[280px] min-h-[36px] relative shrink-0 w-[547.13px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-[280px] items-start justify-end min-h-inherit pb-0 pt-[244px] px-0 relative w-[547.13px]">
        <Container90 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow4() {
  return (
    <div className="box-border content-stretch flex flex-col h-full items-start justify-between p-[25px] relative rounded-[24px] shrink-0 w-[597.13px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.2)]" />
      <Margin7 />
      <Table />
      <Margin8 />
    </div>
  );
}

function Container91() {
  return (
    <div className="content-stretch flex gap-[24px] h-[760px] items-start relative shrink-0 w-full" data-name="Container">
      <BackgroundBorderShadow3 />
      <BackgroundBorderShadow4 />
    </div>
  );
}

function Main() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-full items-start relative shrink-0 w-[1048px]" data-name="Main">
      <Container36 />
      <Container91 />
    </div>
  );
}

function Heading7() {
  return (
    <div className="relative shrink-0 w-[270px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start relative w-[270px]">
        <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-white w-[128.27px]">
          <p className="leading-[28px]">Pending Tasks</p>
        </div>
      </div>
    </div>
  );
}

function Container92() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_6_Free:Black',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white w-[14px]">
        <p className="leading-[16px]"></p>
      </div>
    </div>
  );
}

function Overlay10() {
  return (
    <div className="bg-[rgba(255,255,255,0.05)] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-name="Overlay">
      <Container92 />
    </div>
  );
}

function OverlayBorder4() {
  return (
    <div className="bg-[rgba(234,179,8,0.1)] box-border content-stretch flex flex-col items-start px-[9px] py-[5px] relative rounded-[6px] shrink-0" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(234,179,8,0.2)] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-yellow-500 tracking-[0.25px] uppercase w-[64.53px]">
        <p className="leading-[15px]">Action Req</p>
      </div>
    </div>
  );
}

function Container93() {
  return (
    <div className="absolute content-stretch flex items-start justify-between left-[17px] right-[17px] top-[17px]" data-name="Container">
      <Overlay10 />
      <OverlayBorder4 />
    </div>
  );
}

function Heading2() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[17px] right-[17px] top-[57px]" data-name="Heading 4">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[142.94px]">
        <p className="leading-[20px]">Approve Transaction</p>
      </div>
    </div>
  );
}

function Container94() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[17px] right-[17px] top-[81px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[32px] justify-center leading-[16px] not-italic relative shrink-0 text-[12px] text-gray-400 w-[229.66px]">
        <p className="mb-0">Large transfer to external wallet requires</p>
        <p>approval.</p>
      </div>
    </div>
  );
}

function Container95() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Liberation_Mono:Regular',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-300 w-[72.02px]">
        <p className="leading-[16px]">ID: #88291</p>
      </div>
    </div>
  );
}

function Container96() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-500 w-[42.5px]">
        <p className="leading-[16px]">2m ago</p>
      </div>
    </div>
  );
}

function Container97() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-[17px] right-[17px] top-[125px]" data-name="Container">
      <Container95 />
      <Container96 />
    </div>
  );
}

function OverlayBorder5() {
  return (
    <div className="bg-[rgba(10,10,10,0.8)] h-[158px] relative rounded-[16px] shrink-0 w-full" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Container93 />
      <Heading2 />
      <Container94 />
      <Container97 />
    </div>
  );
}

function Container98() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_6_Free:Black',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white w-[12px]">
        <p className="leading-[16px]"></p>
      </div>
    </div>
  );
}

function Overlay11() {
  return (
    <div className="bg-[rgba(255,255,255,0.05)] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-name="Overlay">
      <Container98 />
    </div>
  );
}

function OverlayBorder6() {
  return (
    <div className="bg-[rgba(59,130,246,0.1)] box-border content-stretch flex flex-col items-start px-[9px] py-[5px] relative rounded-[6px] shrink-0" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(59,130,246,0.2)] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-blue-400 tracking-[0.25px] uppercase w-[40.88px]">
        <p className="leading-[15px]">Review</p>
      </div>
    </div>
  );
}

function Container99() {
  return (
    <div className="absolute content-stretch flex items-start justify-between left-[17px] right-[17px] top-[17px]" data-name="Container">
      <Overlay11 />
      <OverlayBorder6 />
    </div>
  );
}

function Heading8() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[17px] right-[17px] top-[57px]" data-name="Heading 4">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[134.28px]">
        <p className="leading-[20px]">Settlement Request</p>
      </div>
    </div>
  );
}

function Container100() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[17px] right-[17px] top-[81px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[32px] justify-center leading-[16px] not-italic relative shrink-0 text-[12px] text-gray-400 w-[203.61px]">
        <p className="mb-0">Monthly merchant settlement report</p>
        <p>ready.</p>
      </div>
    </div>
  );
}

function Container101() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Liberation_Mono:Regular',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-300 w-[72.02px]">
        <p className="leading-[16px]">ID: #99102</p>
      </div>
    </div>
  );
}

function Container102() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-500 w-[36.66px]">
        <p className="leading-[16px]">1h ago</p>
      </div>
    </div>
  );
}

function Container103() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-[17px] right-[17px] top-[125px]" data-name="Container">
      <Container101 />
      <Container102 />
    </div>
  );
}

function OverlayBorder7() {
  return (
    <div className="bg-[rgba(10,10,10,0.8)] h-[158px] relative rounded-[16px] shrink-0 w-full" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Container99 />
      <Heading8 />
      <Container100 />
      <Container103 />
    </div>
  );
}

function Container104() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_6_Free:Black',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white w-[20px]">
        <p className="leading-[16px]"></p>
      </div>
    </div>
  );
}

function Overlay12() {
  return (
    <div className="bg-[rgba(255,255,255,0.05)] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[32px]" data-name="Overlay">
      <Container104 />
    </div>
  );
}

function OverlayBorder8() {
  return (
    <div className="bg-[rgba(34,197,94,0.1)] box-border content-stretch flex flex-col items-start px-[9px] py-[5px] relative rounded-[6px] shrink-0" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(34,197,94,0.2)] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-green-400 tracking-[0.25px] uppercase w-[46.89px]">
        <p className="leading-[15px]">Verified</p>
      </div>
    </div>
  );
}

function Container105() {
  return (
    <div className="absolute content-stretch flex items-start justify-between left-[17px] right-[17px] top-[17px]" data-name="Container">
      <Overlay12 />
      <OverlayBorder8 />
    </div>
  );
}

function Heading9() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[17px] right-[17px] top-[57px]" data-name="Heading 4">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[82.73px]">
        <p className="leading-[20px]">KYC Update</p>
      </div>
    </div>
  );
}

function Container106() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[17px] right-[17px] top-[81px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[32px] justify-center leading-[16px] not-italic relative shrink-0 text-[12px] text-gray-400 w-[161.2px]">
        <p className="mb-0">User documentation verified</p>
        <p>successfully.</p>
      </div>
    </div>
  );
}

function Container107() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Liberation_Mono:Regular',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-300 w-[72.02px]">
        <p className="leading-[16px]">ID: #11029</p>
      </div>
    </div>
  );
}

function Container108() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-gray-500 w-[39.19px]">
        <p className="leading-[16px]">3h ago</p>
      </div>
    </div>
  );
}

function Container109() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-[17px] right-[17px] top-[125px]" data-name="Container">
      <Container107 />
      <Container108 />
    </div>
  );
}

function OverlayBorder9() {
  return (
    <div className="bg-[rgba(10,10,10,0.8)] h-[158px] relative rounded-[16px] shrink-0 w-full" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Container105 />
      <Heading9 />
      <Container106 />
      <Container109 />
    </div>
  );
}

function Container110() {
  return (
    <div className="relative shrink-0 w-[270px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[12px] items-start relative w-[270px]">
        <OverlayBorder5 />
        <OverlayBorder7 />
        <OverlayBorder9 />
      </div>
    </div>
  );
}

function Button9() {
  return (
    <div className="bg-[rgba(255,255,255,0.05)] relative rounded-[12px] shrink-0 w-[270px]" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center px-px py-[13px] relative w-[270px]">
        <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-gray-300 w-[96.48px]">
          <p className="leading-[20px]">View All Tasks</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorderShadow5() {
  return (
    <div className="relative rounded-[24px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start p-[25px] relative w-full">
          <div className="absolute bg-[rgba(255,215,0,0.1)] blur-[20px] filter right-[-39px] rounded-[9999px] size-[128px] top-[-39px]" data-name="Overlay+Blur">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[128px]" />
          </div>
          <Heading7 />
          <Container110 />
          <Button9 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.2)]" />
    </div>
  );
}

function Container111() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Font_Awesome_6_Free:Black',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black w-[18px]">
        <p className="leading-[16px]"></p>
      </div>
    </div>
  );
}

function BackgroundShadow1() {
  return (
    <div className="absolute bg-[gold] box-border content-stretch flex items-center justify-center left-0 overflow-clip rounded-[9999px] shadow-[0px_10px_15px_-3px_rgba(255,215,0,0.2),0px_4px_6px_-4px_rgba(255,215,0,0.2)] size-[40px] top-0" data-name="Background+Shadow">
      <Container111 />
    </div>
  );
}

function Heading10() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[56px]" data-name="Heading 3">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-white w-[131.08px]">
        <p className="leading-[28px]">Upgrade to Pro</p>
      </div>
    </div>
  );
}

function Container112() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[92px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[32px] justify-center leading-[16px] not-italic relative shrink-0 text-[12px] text-gray-300 w-[260.33px]">
        <p className="mb-0">Get lower fees, higher limits, and dedicated AI</p>
        <p>support.</p>
      </div>
    </div>
  );
}

function Button10() {
  return (
    <div className="absolute bg-[gold] box-border content-stretch flex items-center justify-center left-0 overflow-clip px-0 py-[12px] right-0 rounded-[12px] shadow-[0px_10px_15px_-3px_rgba(255,215,0,0.1),0px_4px_6px_-4px_rgba(255,215,0,0.1)] top-[140px]" data-name="Button">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center w-[129.02px]">
        <p className="leading-[20px]">Unlock Full Access</p>
      </div>
    </div>
  );
}

function Container113() {
  return (
    <div className="h-[184px] relative shrink-0 w-[270px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[184px] relative w-[270px]">
        <BackgroundShadow1 />
        <Heading10 />
        <Container112 />
        <Button10 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow6() {
  return (
    <div className="relative rounded-[24px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex flex-col items-start p-[25px] relative w-full">
          <div className="absolute inset-px opacity-50" data-name="Gradient">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-full" />
          </div>
          <Container113 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.2)]" />
    </div>
  );
}

function Aside() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-full items-start relative shrink-0 w-[320px]" data-name="Aside">
      <BackgroundBorderShadow5 />
      <BackgroundBorderShadow6 />
    </div>
  );
}

function Container114() {
  return (
    <div className="h-[960px] max-w-[1920px] relative shrink-0 w-full z-[1]" data-name="Container">
      <div className="max-w-inherit size-full">
        <div className="box-border content-stretch flex gap-[24px] h-[960px] items-start max-w-inherit p-[24px] relative w-full">
          <Main />
          <Aside />
        </div>
      </div>
    </div>
  );
}

function Container115() {
  return (
    <div className="content-stretch flex flex-col isolate items-start relative shrink-0 w-full" data-name="Container">
      <Header />
      <Container114 />
    </div>
  );
}

export default function Body1() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-name="Body">
      <Container />
      <BodyPaints />
      <Container115 />
    </div>
  );
}