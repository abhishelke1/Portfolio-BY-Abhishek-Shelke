import {
  FiShield,
  FiMapPin,
  FiCalendar,
  FiBell,
  FiWifi,
  FiBattery,
} from "react-icons/fi";

const nodes = [
  [216, 128, 34],
  [112, 70, 20],
  [112, 210, 12],
  [324, 82, 14],
  [352, 193, 23],
  [233, 251, 16],
  [206, 0, 11],
  [42, 135, 11],
  [298, 167, 7],
  [382, 26, 9],
  [30, 275, 19],
  [35, 12, 6],
  [299, -24, 28],
  [446, 137, 12],
  [280, 209, 5],
  [150, 154, 7],
  [157, 284, 9],
  [470, 254, 27],
  [53, 205, 4],
  [8, 71, 9],
  [172, 37, 5],
  [284, 58, 8],
  [362, 287, 13],
];
const edges = [
  [1, 2, 3, 4, 5, 6, 7, 8, 14, 15, 20, 21],
  [2, 6, 7, 11, 15, 19, 20, 21],
  [5, 7, 10, 15, 16, 18],
  [4, 6, 8, 9, 12, 13, 21],
  [5, 8, 9, 13, 14, 17, 22],
  [8, 14, 15, 16, 22],
  [11, 12, 20, 21],
  [10, 11, 15, 18, 19],
  [14],
  [12, 13],
  [16, 18],
  [19],
  [21],
  [17],
  [15, 22],
  [18],
  [],
  [22],
  [19],
  [],
  [21],
];
function Network() {
  return (
    <svg viewBox="0 0 430 282" className="network">
      <defs>
        {["purple", "orange"].map((id, i) => (
          <radialGradient key={id} id={id} cx=".32" cy=".18" r=".86">
            <stop stopColor={i ? "#ffffbf" : "#fff"} />
            <stop offset=".22" stopColor={i ? "#ffa937" : "#beb5ff"} />
            <stop offset=".57" stopColor={i ? "#ff5913" : "#8460ec"} />
            <stop offset=".89" stopColor={i ? "#cd3006" : "#371293"} />
            <stop offset="1" stopColor={i ? "#ff9961" : "#a698ee"} />
          </radialGradient>
        ))}
      </defs>
      <g stroke="#452296" strokeOpacity=".46" strokeWidth="1.15">
        {edges.map((neighbors, i) =>
          neighbors.map((n) => (
            <line
              key={n}
              x1={nodes[i][0]}
              y1={nodes[i][1]}
              x2={nodes[n][0]}
              y2={nodes[n][1]}
            />
          )),
        )}
      </g>
      <circle
        className="pulse"
        cx="216"
        cy="128"
        r="46"
        stroke="#fa4c12"
        fill="none"
      />
      {nodes.map(([x, y, r], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          fill={i ? "url(#purple)" : "url(#orange)"}
        />
      ))}
    </svg>
  );
}

function Roster() {
  return (
    <div className="phone">
      <div className="status">
        9:41 <b />
        <FiWifi />
        <FiBattery />
      </div>
      <div className="app-title">
        <FiShield />
        Sanjivani Security
        <FiBell />
      </div>
      <div className="screen">
        <small>Monday, 12 August</small>
        <strong>My duty</strong>
        <div className="shift">
          <div>
            <FiCalendar />
            Morning shift
          </div>
          <b>06:00 – 14:00</b>
          <span>
            <FiMapPin />
            Main Gate
          </span>
        </div>
        <strong>Weekly roster</strong>
      </div>
    </div>
  );
}

export default function ProjectVisual({ id }) {
  return (
    <div className={"visual " + id} aria-hidden="true">
      {id === "metal" ? (
        <>
          <img
            src={import.meta.env.BASE_URL + "workshop.webp"}
            alt=""
            loading="lazy"
          />
          <div className="weld">
            {Array.from({ length: 16 }, (_, i) => (
              <i
                key={i}
                style={{
                  "--angle": i * 137.5 + "deg",
                  "--delay": -0.17 * i + "s",
                  "--reach": 9 + (i % 5) * 3 + "cqw",
                }}
              />
            ))}
          </div>
          <div className="industrial">
            <svg width="44" viewBox="0 0 50 44">
              <path
                fill="currentColor"
                d="M0 40V4H8L23 25V40L9 21V40ZM27 40V25L42 4H50V40H41V21ZM14 4H36L25 19Z"
              />
            </svg>
            <span>
              THE METAL
              <br />
              EXPERTS
            </span>
          </div>
        </>
      ) : id === "upi" ? (
        <Network />
      ) : (
        <Roster />
      )}
    </div>
  );
}
