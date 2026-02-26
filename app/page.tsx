"use client";
import Image from "next/image";
import { useState } from "react";

interface ScoreBarItem {
  label: string;
  score: number;
  max: number;
  barGradient: string;
  barWidth: number;
}

const scoreItems: ScoreBarItem[] = [
  {
    label: "Emergency Funds",
    score: 0,
    max: 20,
    barGradient: "linear-gradient(90deg, #FF6969 0%, #FF6969 100%)",
    barWidth: 12,
  },
  {
    label: "Liquidity",
    score: 11,
    max: 20,
    barGradient: "linear-gradient(90deg, #FF6969 0%, #FF6969 42.44%, #FFBC70 53.97%, #FFBC70 60%)",
    barWidth: 148,
  },
  {
    label: "Investments",
    score: 20,
    max: 20,
    barGradient: "linear-gradient(90deg, #FF6969 0%, #FF6969 12.58%, #FFBC70 25.48%, #FFBC70 53.97%, #7EFF7E 65%, #7EFF7E 94.23%)",
    barWidth: 219,
  },
  {
    label: "Health Insurance",
    score: 20,
    max: 20,
    barGradient: "linear-gradient(90deg, #FF6969 0%, #FF6969 12.58%, #FFBC70 25.48%, #FFBC70 53.97%, #7EFF7E 65%, #7EFF7E 94.23%)",
    barWidth: 219,
  },
  {
    label: "Life Insurance",
    score: 7,
    max: 20,
    barGradient: "linear-gradient(90deg, #FF6969 0%, #FF6969 59.62%, #FFBC70 96.63%)",
    barWidth: 86,
  },
  {
    label: "Savings",
    score: 16,
    max: 20,
    barGradient: "linear-gradient(90deg, #FF6969 0%, #FF6969 21.63%, #FFBC70 33.17%, #FFBC70 62.02%, #7EFF7E 88.94%)",
    barWidth: 182,
  },
];

const commitOptions = ["₹500", "₹1,000", "₹5,000", "₹6,000"];

function ScoreBarRow({ item }: { item: ScoreBarItem }) {
  return (
    <div className="flex flex-col items-start gap-3 w-[219.33px] flex-none flex-grow">
      <div className="flex flex-row justify-between items-center w-full">
        <span className="font-['Urbanist'] font-bold text-[16px] leading-[19px] text-[#294F7C]">
          {item.label}
        </span>
        <span className="font-['Urbanist'] font-light text-[14px] leading-[17px] text-[#294F7C]">
          {item.score} / {item.max}
        </span>
      </div>
      <div className="relative w-full h-[16px]">
        <div
          className="absolute inset-0 rounded-[30px] opacity-80"
          style={{ background: "#F7F7F7", boxShadow: "inset 0px 0px 4px rgba(0,0,0,0.08)" }}
        />
        <div
          className="absolute top-0 left-0 h-[16px] rounded-[30px] z-10"
          style={{ width: `${item.barWidth}px`, background: item.barGradient }}
        />
      </div>
    </div>
  );
}

function ScoreGauge() {
  return (
    <div className="relative w-[414px] h-[313px] flex-none" role="img" aria-label="Current WealthUp score is 43, better than 46 percent of peers">
      <div
        className="absolute pointer-events-none"
        style={{
          width: "516px", height: "449px", left: "-110px", top: "-169px",
          background: "#FF6A6A", opacity: 0.06, filter: "blur(67px)",
          transform: "rotate(-8.26deg)", borderRadius: "50%",
        }}
      />
      <div
        className="absolute rounded-[16px]"
        style={{
          width: "398px", height: "221px", left: "7px", top: "52px",
          background: "#FFFFFF", boxShadow: "0px 0px 28px rgba(209, 230, 255, 0.6)",
        }}
      />
      <svg className="absolute" style={{ left: "7px", top: "52px" }} width="398" height="221" viewBox="0 0 398 221" fill="none">
        <path d={`M 22 199 A 177 177 0 0 1 376 199`} stroke="#F0F0F0" strokeWidth="22" strokeLinecap="round" fill="none" />
        <defs>
          <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF6969" />
            <stop offset="60%" stopColor="#FF9A5C" />
            <stop offset="100%" stopColor="#FFBC70" />
          </linearGradient>
        </defs>
        {/* End point is derived from score percentage on a semicircle. */}
        <path
          d={`M 22 199 A 177 177 0 0 1 ${199 + 177 * Math.cos(Math.PI - (43 / 100) * Math.PI)} ${199 - 177 * Math.sin((43 / 100) * Math.PI)}`}
          stroke="url(#arcGrad)" strokeWidth="22" strokeLinecap="round" fill="none"
        />
      </svg>
      <Image
        src="/assets/Line.png"
        alt=""
        width={22}
        height={22}
        className="absolute pointer-events-none"
        style={{ left: "275px", top: "80px" }}
        aria-hidden="true"
      />
      <span className="absolute font-['Inter'] font-bold text-[80px] leading-[97px] text-[#FF6A6A]" style={{ left: "147px", top: "114px" }}>
        43
      </span>
      <span className="absolute font-['Urbanist'] font-semibold text-[19px] leading-[23px] text-center tracking-[0.05em] text-[#294F7C]" style={{ width: "227px", left: "92px", top: "214px" }}>
        Current WealthUp Score
      </span>
      <div className="absolute flex flex-col items-center" style={{ left: "196px", top: "17px" }}>
        <div className="bg-white rounded-[8px] px-3 py-2" style={{ boxShadow: "0px 8px 16px -2px rgba(27,33,44,0.12)", width: "192px" }}>
          <p className="font-['Inter'] font-normal text-[14px] leading-[20px] text-[#4B4B4B]">
            You need <span className="font-bold text-[#294F7C]">+27 points</span> to reach a <span className="font-bold text-[#00BA00]">good</span> score of <span className="font-bold text-[#294F7C]">70</span>
          </p>
        </div>
        <div aria-hidden="true" style={{ width: 0, height: 0, borderLeft: "8px solid transparent", borderRight: "8px solid transparent", borderTop: "10px solid white", filter: "drop-shadow(0px 4px 4px rgba(27,33,44,0.06))" }} />
      </div>
      <span className="absolute font-['Urbanist'] italic font-normal text-[16px] leading-[19px] text-[#48688E]" style={{ width: "174px", left: "121px", top: "292px" }}>
        Better than <strong className="not-italic">46%</strong> of peers
      </span>
    </div>
  );
}

function Step1Card() {
  const [selected, setSelected] = useState("₹500");
  const [customAmount, setCustomAmount] = useState("");

  return (
    <article
      className="flex flex-col items-start gap-5 w-[405px] h-[397px] rounded-[20px] p-4"
      aria-labelledby="step-1-title"
      style={{
        background: "#FFFFFF",
        border: "1px solid #294F7C",
        boxShadow: "0px 0px 12px rgba(41, 79, 124, 0.15)",
        paddingLeft: "20px",
        paddingRight: "20px",
      }}
    >
      <div className="flex flex-col items-start gap-3 w-[365px]">
        <span className="font-['Urbanist'] font-semibold text-[12px] leading-[14px] tracking-[0.05em] text-[#FF0000]">
          Step 1: Critical
        </span>
        <div className="flex flex-col items-start gap-1 w-[365px]">
          <h3 id="step-1-title" className="font-['Inter'] font-semibold text-[18px] leading-[22px] text-[#374E6A] w-full">
            Build your safety net (Emergency fund)
          </h3>
          <span className="font-['Inter'] font-normal text-[12px] leading-[17px] text-gray-500 w-full">
            Ankit, avoid a potential 2-year setback. Build your emergency fund to be risk-free within the next 6 months.
          </span>
        </div>

        <div className="flex flex-row justify-center items-end gap-2 h-[23px]">
          <span className="font-['Urbanist'] font-semibold text-[14px] leading-[17px] text-[#374E6A]">
            I can commit to saving
          </span>
          <div
            className="flex items-center justify-center px-[6px] py-[3px] rounded-[4px] h-[23px]"
            style={{ background: "rgba(210, 227, 247, 0.5)" }}
          >
            <span className="font-['Urbanist'] font-semibold text-[14px] leading-[17px] text-[#294F7C]">
              {selected}
            </span>
          </div>
          <span className="font-['Urbanist'] font-semibold text-[14px] leading-[17px] text-[#374E6A]">
            monthly
          </span>
        </div>

        <div className="flex flex-row items-end gap-2 flex-wrap">
          {commitOptions.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setSelected(opt)}
              className="flex items-start px-3 py-[6px] rounded-[4px] font-['Urbanist'] font-semibold text-[12px] leading-[14px] transition-all"
              style={
                selected === opt
                  ? { background: "#E6F2FF", border: "1px solid #294F7C", color: "#363636" }
                  : { background: "transparent", border: "1px solid #D9D9D9", color: "#585858" }
              }
            >
              {opt}
            </button>
          ))}

          <div className="relative flex items-center h-[21px] w-[87px]" style={{ borderBottom: "1px solid #294F7C" }}>
            <span className="font-['Urbanist'] font-semibold text-[12px] text-[#585858] absolute left-0 top-0">
              ₹
            </span>
            <label htmlFor="custom-amount" className="sr-only">
              Custom monthly savings amount in rupees
            </label>
            <input
              id="custom-amount"
              type="text"
              inputMode="numeric"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              placeholder="Enter amount"
              aria-label="Custom monthly amount"
              className="absolute left-[13px] top-0 w-[72px] h-[14px] bg-transparent outline-none font-['Urbanist'] font-normal text-[12px] leading-[14px] text-[#818181] placeholder:text-[#818181]"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col items-start gap-3 w-[365px] isolation-isolate">
        <span className="font-['Urbanist'] font-semibold text-[14px] leading-[17px] text-[#374E6A] z-0">
          Recommended Funds (Top performers)
        </span>

        <div className="relative flex flex-row items-start gap-2 w-[359px] h-[46px] z-[1]">
          <div
            className="flex flex-row items-start gap-[10px] flex-1 h-[46px] rounded-[4px] p-2"
            style={{ border: "1px solid #D9D9D9" }}
          >
            <div className="w-[34px] h-[24px] bg-red-100 rounded flex items-center justify-center flex-shrink-0">
              <Image src="/assets/HDFC.png" alt="HDFC" width={34} height={24} />
            </div>
            <div className="flex flex-col justify-center items-start gap-1">
              <span className="font-['Urbanist'] font-semibold text-[12px] leading-[14px] text-[#363636]">
                HDFC Mid-Cap Fund
              </span>
              <span className="font-['Urbanist'] font-medium text-[10px] leading-[12px] text-[#00BA00]">
                26.6% (3Y)
              </span>
            </div>
          </div>

          <div
            className="flex flex-row items-start gap-[10px] flex-1 h-[46px] rounded-[4px] p-2"
            style={{ background: "#E6F2FF", border: "1px solid #294F7C" }}
          >
            <div className="w-[34px] h-[27px] bg-orange-100 rounded flex items-center justify-center flex-shrink-0">
              <Image src="/assets/BD.png" alt="Bandhan" width={34} height={27} />
            </div>
            <div className="flex flex-col justify-center items-start gap-1">
              <span className="font-['Urbanist'] font-semibold text-[12px] leading-[14px] text-[#363636]">
                Bandhan Small Ca...
              </span>
              <span className="font-['Urbanist'] font-medium text-[10px] leading-[12px] text-[#00BA00]">
                32% (3Y)
              </span>
            </div>
          </div>

          <button
            type="button"
            aria-label="View more recommended funds"
            className="absolute flex items-center justify-center w-[24px] h-[24px] rounded-full z-[2]"
            style={{
              left: "351px", top: "39px",
              background: "rgba(248, 250, 252, 0.2)",
              boxShadow: "0px 0px 15px rgba(74, 144, 226, 0.5)",
            }}
          >
            <svg width="8" height="15" viewBox="0 0 8 15" fill="none" aria-hidden="true">
              <path d="M1 1L7 7.5L1 14" stroke="#294F7C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center gap-4 w-[365px]">
        <button
          type="button"
          aria-label="Start investing today and gain 20 points"
          className="flex flex-row justify-center items-center gap-[10px] w-full h-[54px] rounded-[90px] px-6 py-3"
          style={{ background: "linear-gradient(90deg, #294F7C 0%, #4B90E2 100%)" }}
        >
          <div className="flex flex-row items-center gap-[10px]">
            <span className="font-['Inter'] font-semibold text-[16px] leading-[19px] text-white">
              Start Investing Today
            </span>
            <div className="relative w-[70px] h-[30px]">
              <div
                className="absolute inset-0 rounded-[60px]"
                style={{ background: "#F8FAFC", border: "0.5px solid #00BA00" }}
              />
              <span
                className="absolute font-['Urbanist'] font-semibold text-[14px] leading-[17px] text-[#00BA00]"
                style={{ left: "11px", top: "6px" }}
              >
                +20 pts
              </span>
            </div>
          </div>
        </button>

        <div className="flex flex-row justify-center items-center gap-1">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M11 2L4 11H10L9 18L16 9H10L11 2Z" fill="#294F7C" />
          </svg>
          <span className="font-['Inter'] font-bold text-[14px] leading-[17px] text-[#294F7C]">
            Express setup:{" "}
            <span className="font-normal text-[#294F7C]">Complete in under 3 minutes</span>
          </span>
        </div>
      </div>
    </article>
  );
}

interface LockedStepCardProps {
  stepNumber: number;
  title: string;
  description: string;
  buttonLabel: string;
  points: number;
}

function LockedStepCard({ stepNumber, title, description, buttonLabel, points }: LockedStepCardProps) {
  return (
    <article
      className="flex flex-col items-start justify-between gap-5 w-[405px] h-[397px] rounded-[20px]"
      aria-labelledby={`step-${stepNumber}-title`}
      style={{
        background: "#F6F6F6",
        border: "1px solid #DDDDDD",
        padding: "16px 20px",
      }}
    >
      <div className="flex flex-col items-start gap-3 w-[365px]">
        <span className="font-['Urbanist'] font-medium text-[12px] leading-[14px] tracking-[0.05em] text-[#696969]">
          Step {stepNumber}
        </span>
        <div className="flex flex-col items-start gap-1 w-[365px]">
          <h3 id={`step-${stepNumber}-title`} className="font-['Inter'] font-semibold text-[18px] leading-[22px] text-[#294F7C] w-full">
            {title}
          </h3>
          <span className="font-['Inter'] font-normal text-[12px] leading-[17px] text-gray-500 w-full">
            {description}
          </span>
        </div>
      </div>

      <div className="flex flex-col items-center gap-4 w-[365px]">
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="relative flex flex-row justify-center items-center gap-[10px] w-full h-[54px] rounded-[90px] px-6 py-3"
          style={{
            background: "linear-gradient(90deg, #294F7C 0%, #4B90E2 100%)",
            opacity: 0.5,
          }}
        >
          <span className="font-['Inter'] font-semibold text-[14px] leading-[17px] text-white">
            {buttonLabel}
          </span>
          <div className="relative w-[70px] h-[30px]">
            <div
              className="absolute inset-0 rounded-[60px]"
              style={{ background: "#F8FAFC", border: "0.5px solid #00BA00" }}
            />
            <span
              className="absolute font-['Urbanist'] font-semibold text-[14px] leading-[17px] text-[#00BA00]"
              style={{ left: "50%", transform: "translateX(-50%)", top: "6px", whiteSpace: "nowrap" }}
            >
              +{points} pts
            </span>
          </div>
        </button>

        <div className="flex flex-row justify-center items-center gap-1">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d="M7 9V6.5C7 4.567 8.343 3 10 3C11.657 3 13 4.567 13 6.5V9M5 9H15C15.552 9 16 9.448 16 10V16C16 16.552 15.552 17 15 17H5C4.448 17 4 16.552 4 16V10C4 9.448 4.448 9 5 9Z"
              stroke="#8F8F8F"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-['Inter'] font-normal text-[14px] leading-[17px] text-[#4C4C4C]">
            Complete step 1 (critical) to unlock
          </span>
        </div>
      </div>
    </article>
  );
}

export default function WealthUp() {
  return (
    <div className="min-h-screen pb-16 bg-gradient-to-br from-[#ECF4FB] to-[#F8FAFC] font-['Urbanist',sans-serif]">
      <header>
        <nav className="flex items-center justify-center py-5" aria-label="Primary">
          <Image src="/assets/wealthup1.png" alt="WealthUp" width={120} height={40} />
        </nav>
      </header>

      <main className="flex flex-col items-start gap-8 w-[1307px] mx-auto mt-[55px]">
        <div className="flex flex-row justify-between items-center w-full h-[78px] gap-1">
          <div className="flex flex-col px-2 items-start gap-1 w-[293px] h-[78px]">
            <h1 className="w-[293px] h-[34px] text-[#294F7C] font-['Inter'] font-normal text-[28px] leading-[34px]">
              Good Morning, <span className="font-semibold">Ankit!</span>
            </h1>
            <div className="relative w-[293px] h-[40px]">
              <p className="absolute left-0 top-[6.5px] w-[686px] h-[27px] text-[#294F7C] font-['Inter'] font-normal text-[22px] leading-[27px] whitespace-nowrap">
                At <span className="font-semibold">28</span>, your income is strong, but your wealth efficiency is lagging.
              </p>
            </div>
          </div>
          <div
            className="flex flex-row items-center gap-2 px-5 pl-4 w-[196px] h-[48px] bg-[#E2FFE2] rounded-[80px]"
            style={{ boxShadow: "0px 2px 5.9px rgba(0,0,0,0.05)" }}
          >
            <div className="relative w-[24px] h-[24px] flex-shrink-0">
              <Image src="/assets/check.png" alt="" width={24} height={24} aria-hidden="true" />
            </div>
            <span className="w-[140px] h-[18px] text-[#098309] font-['Inter'] font-normal text-[16px] leading-[18px]">
              Verified Analysis
            </span>
          </div>
        </div>

        <section
          aria-labelledby="wealth-score-heading"
          className="relative flex flex-col items-start gap-7 p-6 w-[1307px] h-[397px] rounded-[20px] overflow-hidden"
          style={{ background: "#F8FAFC", boxShadow: "0px 0px 15px rgba(74, 144, 226, 0.5)" }}
        >
          <h2 id="wealth-score-heading" className="sr-only">
            WealthUp score overview
          </h2>
          <div className="absolute pointer-events-none" style={{ width: "1440px", height: "1440px", left: "217px", top: "-570px", opacity: 0.1, transform: "rotate(27.4deg)", zIndex: 0 }}>
            <div className="absolute w-full h-full" style={{ background: "conic-gradient(from 180deg at 50% 50%, rgba(207,230,247,0.1) 0deg, rgba(74,144,226,0.5) 180deg, rgba(207,230,247,0.1) 360deg)", filter: "blur(50px)" }} />
          </div>
          <div className="absolute pointer-events-none" style={{ width: "1418.59px", height: "399.49px", left: "-113.66px", top: "114.49px", background: "#FFFFFF", opacity: 0.8, filter: "blur(22px)", transform: "rotate(6.26deg)", zIndex: 1 }} />

          <div className="relative flex flex-row justify-between items-center gap-6 w-[1259px] h-[349px]" style={{ zIndex: 2 }}>
            <ScoreGauge />

            <div className="flex flex-col justify-center items-start gap-8 w-[746px] h-[349px]">
              <div className="flex flex-col items-start gap-3 w-[484px]">
                <h3 className="font-['Urbanist'] font-normal text-[20px] leading-[24px] text-[#294F7C]">
                  Financial independence age
                </h3>
                <div className="relative flex flex-row items-center w-[484px] h-[131px]">
                  <div className="flex flex-col justify-center items-center gap-[10px] w-[210px] h-[131px] rounded-l-[8px] z-0" style={{ background: "#F9F9F9", borderWidth: "1px 0px 1px 1px", borderStyle: "solid", borderColor: "#FFFFFF", boxShadow: "0px 0px 24px rgba(74,144,226,0.25)", padding: "12px 8px" }}>
                    <span className="font-['Urbanist'] font-semibold text-[14px] leading-[17px] text-center tracking-[0.05em] text-[#828282]">Current Trajectory</span>
                    <span className="font-['Urbanist'] font-bold text-[30px] leading-[36px] text-center tracking-[0.05em] text-[#616161]">65</span>
                    <span className="font-['Urbanist'] font-normal text-[12px] leading-[14px] text-center tracking-[0.05em] text-[#7C7C7C] w-[150px]">Based on current savings you have</span>
                  </div>
                  <div className="flex flex-col justify-center items-center gap-[10px] w-[210px] h-[125px] rounded-r-[8px] z-[1]" style={{ background: "#EAF4FB", border: "1px solid #FFFFFF", boxShadow: "0px 0px 24px rgba(74,144,226,0.25)", padding: "12px 8px" }}>
                    <span className="font-['Urbanist'] font-semibold text-[14px] leading-[17px] text-center tracking-[0.05em] text-[#307ED9]">Your Potential</span>
                    <span className="font-['Urbanist'] font-bold text-[30px] leading-[36px] text-center tracking-[0.05em] text-[#294F7C]">38</span>
                    <span className="font-['Urbanist'] font-normal text-[12px] leading-[14px] text-center tracking-[0.05em] text-[#294F7C] w-[163px]">By following our personalized roadmap</span>
                  </div>
                  <div className="absolute z-[2] w-[1px] bg-[#DADADA]" style={{ height: "114px", left: "210px", top: "9px" }} />
                  <div className="absolute z-[3] flex items-center" style={{ left: "130px", top: "44px" }}>
                    <div className="flex items-center justify-center h-[28px] pl-3 pr-1" style={{ background: "#00BA00", borderRadius: "4px 0 0 4px", minWidth: "110px" }}>
                      <span className="font-['Inter'] font-bold text-[11px] text-white whitespace-nowrap">✨ 27 years sooner !</span>
                    </div>
                    <div style={{ width: 0, height: 0, borderTop: "14px solid transparent", borderBottom: "14px solid transparent", borderLeft: "12px solid #00BA00" }} />
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start gap-3 w-[746px]">
                <h3 className="font-['Urbanist'] font-normal text-[20px] leading-[24px] text-[#294F7C]">Your score breakdown</h3>
                <div className="flex flex-col items-start gap-5 w-[746px]">
                  <div className="flex flex-row items-center pl-2 gap-5 w-[746px]">
                    <ScoreBarRow item={scoreItems[0]} />
                    <div className="flex-none w-[1px] h-[38px] bg-[#D4D4D4]" />
                    <ScoreBarRow item={scoreItems[1]} />
                    <div className="flex-none w-[1px] h-[38px] bg-[#D4D4D4]" />
                    <ScoreBarRow item={scoreItems[2]} />
                  </div>
                  <div className="flex flex-row items-center pl-2 gap-5 w-[746px]">
                    <ScoreBarRow item={scoreItems[3]} />
                    <div className="flex-none w-[1px] h-[38px] bg-[#D4D4D4]" />
                    <ScoreBarRow item={scoreItems[4]} />
                    <div className="flex-none w-[1px] h-[38px] bg-[#D4D4D4]" />
                    <ScoreBarRow item={scoreItems[5]} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          aria-labelledby="roadmap-heading"
          className="flex flex-col items-start gap-7 p-6 w-[1307px] h-[502px] rounded-[20px]"
          style={{ background: "#F8FAFC", boxShadow: "0px 0px 15px rgba(74, 144, 226, 0.5)" }}
        >
          <div className="flex flex-row items-center gap-8 w-[1259px] h-[29px]">
            <h2 id="roadmap-heading" className="font-['Urbanist'] font-normal text-[24px] leading-[29px] text-[#294F7C] w-[542px]">
              Your personalized roadmap to{" "}
              <span className="font-bold">70+ WealthUp</span> score
            </h2>
          </div>

          <div className="flex flex-row flex-wrap items-start gap-5 w-[1258px] h-[397px]">
            <Step1Card />
            <LockedStepCard
              stepNumber={2}
              title="Optimize investments"
              description="Invest regularly to build long-term wealth. Explore diversified mutual funds and asset allocation strategies tailored to your risk profile."
              buttonLabel="Begin Investing"
              points={12}
            />
            <LockedStepCard
              stepNumber={3}
              title="Maximize growth"
              description="Accelerate your financial future by reviewing advanced growth options, retirement planning, and tax-efficient investment vehicles."
              buttonLabel="Analyse your Mutual Funds"
              points={8}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
