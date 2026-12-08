const ink = "#20201e";
const vermilion = "#ff503d";
const ivory = "#eee8d9";

function DeliveryMap() {
  return (
    <>
      <defs>
        <pattern id="delivery-blocks" width="96" height="70" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)">
          <rect x="4" y="5" width="52" height="32" fill="#393a37" />
          <rect x="62" y="5" width="29" height="32" fill="#45443d" />
          <rect x="4" y="42" width="87" height="22" fill="#353633" />
        </pattern>
      </defs>
      <rect width="640" height="300" fill={ink} />
      <rect width="640" height="300" fill="url(#delivery-blocks)" />
      <path d="M-20 278 95 234 171 163 265 150 379 68 528 42 666 -18" fill="none" stroke="#151918" strokeWidth="38" />
      <path d="m87 214 105-29-14-45 125-36 14 48 142-41 50 16" fill="none" stroke="#171716" strokeWidth="12" />
      <path d="m87 214 105-29-14-45 125-36 14 48 142-41 50 16" fill="none" stroke={vermilion} strokeWidth="5" strokeLinejoin="round" />
      <circle cx="87" cy="214" r="13" fill={ink} stroke={ivory} strokeWidth="3" />
      <circle cx="87" cy="214" r="4" fill={ivory} />
      <circle cx="509" cy="127" r="21" fill={vermilion} fillOpacity=".18" />
      <circle cx="509" cy="127" r="8" fill={vermilion} stroke={ink} strokeWidth="2" />
      <g className="work-diagram-type" fill={ivory}>
        <text x="67" y="250">PICKUP</text>
        <text x="448" y="90">IN TRANSIT</text>
      </g>
    </>
  );
}

function DocumentSheets() {
  return (
    <>
      <rect width="640" height="300" fill="#d8cfc0" />
      <g transform="translate(182 -12) rotate(-15 126 160)" stroke={ink}>
        <rect x="-35" y="37" width="217" height="300" fill="#a59d8f" />
        <rect x="-20" y="20" width="217" height="300" fill="#c9c0ae" />
        <rect x="-5" y="3" width="217" height="300" fill="#f0ebde" />
        <g strokeWidth="3">
          <path d="M16 48h144M16 75h165M16 85h160M16 95h120M16 126h169M16 136h160M16 146h126M16 181h143M16 191h163M16 201h110M16 236h162M16 246h102" />
        </g>
        <path d="M14 118h173v36H14z" fill={vermilion} fillOpacity=".45" stroke={vermilion} />
      </g>
      <g transform="translate(345 119)">
        <rect width="186" height="101" fill={ink} />
        <path d="M17 19h18m-18 0v17m151 48h-17m17 0V68" stroke={vermilion} strokeWidth="2" fill="none" />
        <text x="29" y="50" fill={ivory} className="work-diagram-type">SOURCE PASSAGE</text>
        <path d="M29 65h108m-108 8h77" stroke="#a5a097" strokeWidth="2" />
      </g>
    </>
  );
}

function MaintenanceSignals() {
  const profiles = [
    "0,0 33,-3 61,1 79,-3 98,2 110,-11 124,13 134,-25 148,22 162,-12 176,4 197,0 222,-2 245,2 265,-6 279,9 295,-21 306,27 321,-32 337,14 353,-7 369,3 400,0 431,2 459,-1 488,2 520,-2",
    "0,0 35,0 66,-3 88,2 112,-5 132,0 150,-7 168,8 191,-3 220,2 249,-3 278,1 297,-10 312,15 328,-18 341,23 354,-8 380,4 410,0 440,-2 470,2 500,-2 520,1",
    "0,0 31,3 55,-1 82,3 112,-2 134,3 155,-4 183,1 210,-3 232,4 260,-2 283,4 305,-5 320,13 331,-19 346,15 359,-9 376,2 400,-4 430,2 455,-3 489,2 520,0",
  ];
  return (
    <>
      <defs>
        <pattern id="equipment-graph" width="22" height="22" patternUnits="userSpaceOnUse">
          <path d="M22 0H0v22" stroke="#57403b" strokeWidth="1" fill="none" />
        </pattern>
      </defs>
      <rect width="640" height="300" fill="#261d1c" />
      <rect x="44" y="38" width="552" height="218" fill="url(#equipment-graph)" />
      {profiles.map((points, index) => (
        <polyline key={points} points={points} transform={`translate(60 ${85 + index * 63})`} fill="none" stroke={index === 0 ? vermilion : "#cba997"} strokeWidth={index === 0 ? 3 : 2} strokeLinejoin="round" />
      ))}
      <path d="M381 34v214" stroke={vermilion} strokeWidth="1.5" strokeDasharray="3 5" />
      <circle cx="381" cy="53" r="5" fill={vermilion} />
      <text x="60" y="279" className="work-diagram-type" fill="#d7bfb1">SENSOR TELEMETRY</text>
    </>
  );
}

function FieldPlan() {
  return (
    <>
      <defs>
        <pattern id="crop-rows" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(36)">
          <path d="M3 0v14" stroke="#c5c2a3" strokeWidth="3" />
        </pattern>
        <pattern id="field-rows" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)">
          <path d="M3 0v13" stroke="#798976" strokeWidth="3" />
        </pattern>
      </defs>
      <rect width="640" height="300" fill="#344038" />
      <path d="m-50 -20 235 0 86 140-145 103-171-46zM191 -20h195l40 93-149 40zM147 244l137-98 151 177-217 35z" fill="url(#crop-rows)" />
      <path d="m413 -12 230-10 10 88-207 6zM307 133l152-46 205 2 19 151-233 79zM-18 187l140 42 56 89-211 16z" fill="url(#field-rows)" />
      <path d="m191 -8 87 127-143 107" stroke="#d5c6a7" fill="none" strokeWidth="4" />
      <circle cx="278" cy="119" r="15" fill={vermilion} />
      <path d="M270 119h16m-8-8v16" stroke={ink} strokeWidth="2" />
      <rect x="295" y="103" width="114" height="30" fill={ivory} />
      <text x="307" y="123" className="work-diagram-type" fill={ink}>CROP PLAN</text>
    </>
  );
}

const diagrams = {
  delivery: DeliveryMap,
  documents: DocumentSheets,
  maintenance: MaintenanceSignals,
  agro: FieldPlan,
};

export default function ProjectVisual({ type }) {
  const Diagram = diagrams[type];
  return (
    <svg className="work-diagram" viewBox="0 0 640 300" aria-hidden="true" focusable="false">
      <Diagram />
    </svg>
  );
}
