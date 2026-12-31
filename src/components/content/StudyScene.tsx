type SceneProps = { slug: string; second: boolean };

function Office({ late, home }: { late: boolean; home: boolean }) {
  return (
    <>
      <rect width="240" height="124" fill={late ? "#ffe6dc" : "#e1f2ff"} />
      {home ? <>
        <path fill="#ffe9cd" d="M0 0h240v110H0z"/>
        <rect x="12" y="9" width="73" height="70" rx="4" fill="#94daff" stroke="white" strokeWidth="5"/>
        <circle cx="53" cy="32" r="12" fill="#ffe47b"/>
        <path d="M14 72q28-42 68-9v13H14" fill="#7fcbaa"/>
        <path d="M8 5h26Q31 43 15 49l9 33H7" fill="#fa9779"/>
        <path d="M13 107V87q-7-9 0-17l4 6q8-3 13 0l5-6q5 12-1 17l7 20" fill="#db8536"/>
        <path d="M17 82h3m6 0h3" stroke="#543325" strokeWidth="2"/>
      </> : <>
      <rect x="12" y="10" width="142" height="88" rx="6" fill={late ? "#888bd3" : "#99dbff"} stroke="white" strokeWidth="5"/>
      <circle cx="39" cy={late ? 54 : 31} r="14" fill="#ffda69"/>
      {[46,30,63,39,57].map((h,i) => <g key={i} transform={`translate(${15+i*27} ${97-h})`}>
        <rect width="26" height={h} fill={late ? "#50558d" : "#66b3ed"}/>
        <path d="M6 8h5m4 0h5M6 19h5m4 0h5" stroke={late ? "#ffe498" : "#caeeff"} strokeWidth="5"/>
      </g>)}
      <path d="M59 10v88m48 0V10M12 49h142" stroke="white" strokeWidth="4"/>
      </>}
      <circle cx="202" cy="30" r="21" fill="white" stroke="#405482" strokeWidth="4"/>
      <path d={late ? "M202 16v14l-8 9" : "M202 16v14l-11 5"} stroke="#405482" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <rect x="143" y="77" width="44" height="56" rx="15" fill="#364a76"/>
      <path d="M103 117V91q0-24 24-24t28 24l4 26" fill={home ? "#19ad99" : "#3977ed"}/>
      <path d="M120 56v15q7 10 14 0V56" fill="#f3a87e"/>
      <rect x="104" y="27" width="43" height="38" rx="16" fill="#ffcfaa"/>
      <path d="M103 44Q91 16 122 15q29-2 28 23l-4 15-9-2-7-19q-8 11-27 12" fill="#273758"/>
      <circle cx="138" cy="48" r="5" fill="#ffcfaa"/>
      <circle cx="112" cy="48" r="2" fill="#243552"/>
      <path d="M111 56q4 3 7 0" fill="none" stroke="#a55149" strokeWidth="2"/>
      <path d="M137 86l-7 17H97" stroke="#ffcfaa" strokeWidth="10" fill="none" strokeLinecap="round"/>
      <path d="M41 70h53l9 35H50z" fill="#455d89"/>
      <circle cx="72" cy="87" r="4" fill="#cee5ff"/>
      <path d="M50 106h70" stroke="#273758" strokeWidth="5"/>
      <path d="M205 93q-31-15-19-25 16-3 19 25-2-36 14-33 12 6-14 33 24-26 25-10 0 8-25 10" fill="#22ac88"/>
      <path d="M190 89h30l-5 21h-20" fill="#ffad52"/>
      <path d="M0 109h240v15H0" fill="#d49767"/>
      <path d="M0 109h240" stroke="#ffc689" strokeWidth="6"/>
    </>
  );
}

function Commute({ far }: { far: boolean }) {
  const blue = far ? "#6253c4" : "#176ace";
  return (
    <>
      <rect width="240" height="124" fill={far ? "#efeaff" : "#e5f6ff"}/>
      <path d="M0 90Q45 60 103 86T240 78V124H0" fill="#afe2cd"/>
      <path d="M0 108h240" stroke="#72859e" strokeWidth="23"/>
      <path d="M0 110h240" stroke="white" strokeDasharray="15 9" strokeWidth="2"/>
      <g transform={far ? "translate(1 0)" : "translate(24 0)"}>
        <rect x="11" y="56" width="46" height="40" rx="3" fill="white"/>
        <path d="M4 60l29-28 31 28z" fill="#ff795b"/>
        <path d="M19 96V74h13v22M39 70h11v11H39" fill="#4473a9"/>
      </g>
      <g transform={far ? "translate(182 0)" : "translate(160 0)"}>
        <path d="M0 96V29l38-9v76" fill={blue}/><path d="M38 20l13 10v66H38" fill="#273f83"/>
        {[39,54,69].map(y=><path key={y} d={`M6 ${y}h6m4 0h6m4 0h6`} stroke="#c4edff" strokeWidth="7"/>)}
        <path d="M13 96V82h12v14" fill="#ffe1a1"/>
      </g>
      <g stroke={blue} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={far ? "M43 23H164l-8-8M164 23l-8 8M170 44H68l8-8M68 44l8 8" : "M73 23H144l-8-8M144 23l-8 8M144 44H82l8-8M82 44l8 8"}/>
      </g>
      <rect x="86" y="68" width="68" height="32" rx="8" fill={far ? "#ffae34" : "#08ae94"}/>
      <path d="M92 80h12m4 0h12m4 0h10m4 0h12" stroke="#29436a" strokeWidth="12"/>
      <path d="M87 92h65" stroke="white" strokeWidth="3"/>
      {[100,140].map(x=><circle key={x} cx={x} cy="100" r="6" fill="white" stroke="#283a58" strokeWidth="4"/>)}
    </>
  );
}

const ink = "#263f69";
const blue = "#3476eb";
const teal = "#078772";

function Coin({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`}>
    <circle r="19" fill="#ffe47d" stroke="#f9ad23" strokeWidth="5"/>
    <path d="M-11-7l6 15 5-13 5 13 6-15M-12 0h24" stroke="#a85d0a" strokeWidth="3" strokeLinejoin="round" fill="none"/>
  </g>;
}

function Envelope({ color }: { color: string }) {
  return <>
    <rect x="30" y="43" width="118" height="66" rx="9" fill={color}/>
    <rect x="43" y="17" width="92" height="68" rx="6" fill="white"/>
    <path d="M55 32h44M55 44h66M55 56h56" stroke="#98b8d9" strokeWidth="6"/>
    <path d="M30 46l59 34 59-34v55q0 8-8 8H38q-8 0-8-8" fill={color}/>
    <path d="M35 104l54-31 54 31" fill="white" opacity=".18"/>
    <Coin x={89} y={77}/>
  </>;
}

function Bonus({ second }: { second: boolean }) {
  return <>
    {!second && <Envelope color={blue}/>}
    {second ? <>
      <g transform="translate(-12 12) scale(.72)"><Envelope color={teal}/></g>
      <path d="M102 63h25m-12-13v26" stroke={ink} strokeWidth="6" strokeLinecap="round"/>
      <path d="M160 55q-31-25-11-28 11-2 20 23 10-33 24-24 12 9-16 29" fill="none" stroke="#ef5d57" strokeWidth="7"/>
      <rect x="132" y="55" width="77" height="53" rx="6" fill="#ffad44"/>
      <rect x="126" y="49" width="89" height="17" rx="4" fill="#ffd367"/>
      <path d="M170 49v59" stroke="#ec5751" strokeWidth="13"/>
    </> : <>
      <path d="M155 68V49a19 19 0 0 1 38 0v19" fill="none" stroke={ink} strokeWidth="10"/>
      <rect x="143" y="56" width="62" height="50" rx="10" fill="#ffbf45"/>
      <circle cx="174" cy="77" r="7" fill={ink}/><path d="M174 78v14" stroke={ink} strokeWidth="6"/>
    </>}
  </>;
}

function LunchRide({ second }: { second: boolean }) {
  if (second) return <>
    <g transform="rotate(-9 75 68)">
      <rect x="13" y="40" width="128" height="77" rx="12" fill="#293e69"/>
      <rect x="21" y="22" width="108" height="53" rx="6" fill="#bbdcff"/>
      <path d="M21 38h108" stroke="#426acc" strokeWidth="12"/>
      <rect x="13" y="63" width="128" height="54" rx="10" fill="#487bea"/>
      <rect x="96" y="75" width="48" height="26" rx="9" fill={ink}/>
      <circle cx="109" cy="88" r="5" fill="#ffe07c"/>
    </g>
    <path d="M139 10H225V111l-11-6-10 6-11-6-11 6-11-6-11 6-10-6-11 6Z" fill="white"/>
    <g fill={ink} fontSize="18" fontWeight="800" textAnchor="middle">
      <text x="182" y="36">−9,000</text><text x="182" y="59">−3,000</text>
      <path d="M149 68h66" stroke="#9bacc4" strokeDasharray="5 3" strokeWidth="2"/>
      <text x="182" y="92" fill="#bf4032">−12,000</text>
    </g>
  </>;
  return <>
    <rect x="94" y="15" width="130" height="65" rx="13" fill={teal}/>
    <path d="M103 37h23m6 0h23m6 0h23m6 0h25" stroke="#daf5ff" strokeWidth="25"/>
    <path d="M96 61h126" stroke="#ffda69" strokeWidth="6"/>
    {[122,198].map(x=><circle key={x} cx={x} cy="80" r="11" stroke={ink} strokeWidth="7" fill="white"/>)}
    <g transform="rotate(-6 70 80)">
      <rect x="13" y="36" width="113" height="75" rx="13" fill="#bbcede" stroke="white" strokeWidth="4"/>
      <circle cx="46" cy="74" r="26" fill="white"/>
      <circle cx="46" cy="74" r="12" fill="#ffb42d"/>
      <path d="M82 58h27M82 88h27" stroke="#5bb577" strokeWidth="20" strokeLinecap="round"/>
      <path d="M82 88h27" stroke="#ef7655" strokeWidth="20" strokeLinecap="round"/>
    </g>
    <path d="M143 93l10 10 22-24" stroke={teal} strokeWidth="8" strokeLinecap="round" fill="none"/>
  </>;
}

function DateTile({ day, color }: { day: number; color: string }) {
  return <>
    <rect width="85" height="79" rx="10" fill="white"/>
    <path d="M0 25V10Q0 0 10 0h65q10 0 10 10v15" fill={color}/>
    <path d="M20-4v15M65-4v15" stroke={ink} strokeWidth="7" strokeLinecap="round"/>
    <text x="42" y="65" textAnchor="middle" fontSize="32" fontWeight="800" fill={ink}>{day}</text>
  </>;
}

function Milestone({ slug, second }: SceneProps) {
  const anniversary = slug === "anniversary";
  if (!second) return <>
    <g transform="translate(23 24)"><DateTile day={anniversary ? 14 : 20} color={blue}/></g>
    {anniversary ? <g>
      <path d="M141 23h54c0 28-17 30-17 40s17 11 17 38h-54c0-27 17-28 17-38s-17-12-17-40" fill="white" stroke={ink} strokeWidth="5"/>
      <path d="M149 38h38l-19 22zM147 96l21-18 21 18" fill="#ffb42c"/>
      <path d="M168 58v26" stroke="#ffb42c" strokeWidth="3" strokeDasharray="4 4"/>
      <path d="M137 20h62m-62 84h62" stroke={ink} strokeWidth="8" strokeLinecap="round"/>
    </g> : <>
      <path d="M152 103V20h50v83" stroke={ink} strokeWidth="6" fill="white"/>
      <path d="M153 20l32 11v81l-32-10" fill="#799bcd"/>
      <path d="M182 65h-58l15-15m-15 15 15 15" stroke="#d6563e" strokeWidth="8" strokeLinecap="round" fill="none"/>
    </>}
  </>;
  if (!anniversary) return <>
    <g transform="translate(8 0)"><Envelope color={teal}/></g>
    <circle cx="175" cy="46" r="34" fill="#ffcc56"/>
    <text x="175" y="54" fontSize="23" fontWeight="900" textAnchor="middle" fill={ink}>50만</text>
    <path d="M154 87l14 14 39-35" stroke={teal} strokeWidth="10" fill="none" strokeLinecap="round"/>
  </>;
  return <>
    <path d="M96 64l-23 48 24-9 10 16 13-39 15 39 9-16 24 9-23-50" fill="#ed6556"/>
    <circle cx="120" cy="49" r="40" fill="#ffe895" stroke="#f8ad20" strokeWidth="9"/>
    <text x="120" y="59" fontSize="29" fontWeight="900" textAnchor="middle" fill={ink}>1년</text>
    <path d="M25 45l22 10m-4-35 16 17m131 31 25 10m-34-39 16-18" stroke="#4694f6" strokeWidth="8"/>
    <path d="M42 90l18-12m134-26 25-7" stroke="#ffab20" strokeWidth="8"/>
  </>;
}

function WeeklyPay({ second }: { second: boolean }) {
  return <>
    <g transform={second ? "translate(-6 8) scale(.92)" : "translate(31 0)"}>
      <rect x="21" y="22" width="136" height="82" rx="12" fill="#4269bf"/>
      <rect x="30" y="30" width="118" height="66" rx="8" stroke="#94bbff" strokeWidth="3" fill="none"/>
      <Coin x={second ? 89 : 65} y={63}/>
      {!second && <Coin x={114} y={63}/>}
    </g>
    {second && <>
      <path d="M146 64h26m-13-13v26" stroke={ink} strokeWidth="7" strokeLinecap="round"/>
      <Coin x={202} y={64}/>
    </>}
  </>;
}

function Artwork(props: SceneProps) {
  const { slug, second } = props;
  switch (slug) {
    case "raise-and-commute": return <Office late={second} home={false}/>;
    case "remote-days": return second ? <Office late={false} home/> : <Commute far/>;
    case "bonus-risk": return <Bonus second={second}/>;
    case "benefit-budget": return <LunchRide second={second}/>;
    case "anniversary":
    case "bonus-cutoff": return <Milestone {...props}/>;
    case "same-hourly-rate": return <WeeklyPay second={second}/>;
  }
}

const captions: Record<string, [string, string]> = {
  "remote-days": ["출근일 왕복 2시간", "재택일 통근 0분"],
  "bonus-risk": ["연봉 전액 보장", "성과급 400만원 수령"],
  "benefit-budget": ["회사에서 제공", "하루 12,000원 지출"],
  anniversary: ["1년까지 하루 남음", "근속 1년 달성"],
  "bonus-cutoff": ["기준일 전 퇴사", "기준일까지 재직"],
  "same-hourly-rate": ["시급에 이미 포함", "주급에 따로 추가"],
};

export default function StudyScene({ slug, second }: SceneProps) {
  const raise = slug === "raise-and-commute";
  return (
    <>
      <svg aria-hidden="true" viewBox="0 0 240 124" className={`w-full rounded-xl ${second ? "bg-[#def6f1]" : "bg-[#eaf1ff]"}`}>
        <Artwork slug={slug} second={second}/>
      </svg>
      {raise ? <>
        <p className="py-2 text-sm font-bold">하루 {second ? 9 : 8}시간 근무</p>
        <svg aria-hidden="true" viewBox="0 0 240 124" className="w-full rounded-xl"><Commute far={second}/></svg>
        <p className="pt-2 text-sm font-bold">왕복 {second ? "2시간" : "30분"}</p>
      </> : <p className="pt-2 font-bold text-slate-800 sm:text-sm">{captions[slug][Number(second)]}</p>}
    </>
  );
}
export function SharedScene({ slug }: { slug: string }) {
  if (slug === "rotating-shifts") return (
    <div className="mb-3 rounded-2xl bg-white p-4 text-center text-sm text-slate-700">
      <p className="mb-3 font-bold">둘째 주에만 1시간 더 일하면?</p>
      <div className="grid grid-cols-[1fr_2fr_1fr_1fr] gap-1.5">
        {["10", "19 → 20", "10", "20"].map((hours, i) => (
          <div key={i} className={`rounded-xl py-2 ${i === 1 ? "bg-blue-700 text-white" : "bg-slate-100"}`}>
            <p className="text-xs">{i+1}주차</p>
            <strong className="text-base sm:text-xl">{hours}</strong>
          </div>
        ))}
      </div>
      <p className="mt-2 text-xs">주별 소정근로시간 · 단위 시간</p>
    </div>
  );
  if (slug === "ten-more-days") return (
    <div className="mb-3 rounded-2xl bg-white px-3 py-3 text-center">
      <svg aria-hidden="true" viewBox="0 0 360 108" className="mx-auto w-full max-w-md">
        <g transform="translate(6 14)"><DateTile day={15} color={blue}/></g>
        <g transform="translate(269 14)"><DateTile day={25} color={teal}/></g>
        <text x="180" y="42" fontSize="23" fontWeight="800" textAnchor="middle" fill={ink}>+10일</text>
        <path d="M108 61h141l-12-12m12 12-12 12" stroke={ink} strokeWidth="5" strokeLinecap="round" fill="none"/>
        {Array.from({length:10},(_,i)=><circle key={i} cx={114+i*14} cy="82" r="5" fill="#fbb431"/>)}
      </svg>
      <p className="text-sm font-bold">3월 15일에서 25일로 퇴사를 미룬 경우</p>
    </div>
  );
  if (slug === "fifteen-hours") return (
    <div className="mb-3 rounded-2xl bg-white px-3 py-3">
      <svg aria-hidden="true" viewBox="0 0 350 108" className="mx-auto w-full max-w-md">
        <circle cx="55" cy="53" r="44" fill="#edf4ff" stroke={blue} strokeWidth="7"/>
        <path d="M55 53L17 41A40 40 0 0 1 55 13Z" fill="#ffb729"/>
        <path d="M55 16v37h26" stroke={ink} strokeWidth="6" strokeLinecap="round" fill="none"/>
        {["월","화","수","목","금"].map((day,i)=><g key={day} transform={`translate(${115+i*47} 16)`}>
          <rect width="42" height="74" rx="9" fill="#e4efff"/>
          <text x="21" y="27" textAnchor="middle" fontSize="18" fontWeight="700" fill={ink}>{day}</text>
          <rect y="36" width="42" height="38" rx="9" fill="#ffe49a"/>
          <text x="21" y="62" textAnchor="middle" fontSize="19" fontWeight="800" fill={ink}>+12</text>
        </g>)}
      </svg>
      <p className="text-center text-sm font-bold">하루 12분 × 5일 = 주 1시간 추가</p>
    </div>
  );
  return null;
}
