// Cars and scooters, cut from paper. They stand at 0,0, face right and grow upward, like the walker.
// Without colors they are one flat shape, for the shadow. A car is 96 long, about 4.6 meters, and the rest is drawn to that.

const INK = "#1f0f2b";
const GLASS = "#cfe9f1";

export type VehicleLook = {
  kind: "car" | "taxi" | "jeep" | "scooter" | "metro";
  color: string;
  /** The color of a delivery box on the back of a scooter. */
  box?: string;
  /** Which end of a metro carriage is the end of the train. */
  nose?: "front" | "back";
};

function Wheel({ x, r, flat }: { x: number; r: number; flat: boolean }) {
  return (
    <>
      <circle cx={x} cy={-r} r={r} fill={flat ? undefined : INK} />
      {!flat && <circle cx={x} cy={-r} r={r * 0.42} fill="var(--paper)" />}
    </>
  );
}

const CAR = "M-47 -9L-48 -20C-47 -25 -37 -26 -31 -27L-19 -40C-17 -42 13 -42 17 -40L31 -27C41 -26 47 -23 48 -17L47 -9Z";
const JEEP = "M-46 -11V-28L-42 -46H16L25 -30H43C47 -30 48 -26 48 -21V-11Z";

function Car({ kind, color, flat }: VehicleLook & { flat: boolean }) {
  const isJeep = kind === "jeep";
  return (
    <>
      {isJeep && <path d="M-52 -34H-45V-16H-52Z" fill={flat ? undefined : INK} />}
      <path d={isJeep ? JEEP : CAR} fill={flat ? undefined : color} />
      {!flat && (
        <>
          {kind === "taxi" && <path d="M-31 -27L-19 -40C-17 -42 13 -42 17 -40L31 -27Z" fill="var(--fast)" />}
          <path
            d={isJeep ? "M-37 -41H-15V-29H-40ZM-11 -41H13L19 -29H-11Z" : "M-25 -27L-15 -37H-3V-27ZM1 -27V-37H13L24 -27Z"}
            fill={GLASS}
          />
          <path d={isJeep ? "M42 -25H48V-19H42Z" : "M41 -22H48V-16H42Z"} fill="#ffd36b" />
          <path d="M-47 -23H-43V-16H-47Z" fill="var(--brick)" />
        </>
      )}
      <Wheel x={-27} r={isJeep ? 11 : 9.5} flat={flat} />
      <Wheel x={27} r={isJeep ? 11 : 9.5} flat={flat} />
    </>
  );
}

function Scooter({ color, box, flat }: VehicleLook & { flat: boolean }) {
  const ink = flat ? undefined : INK;
  return (
    <>
      <Wheel x={-19} r={8} flat={flat} />
      <Wheel x={21} r={8} flat={flat} />
      <path d="M-30 -14C-30 -27 -20 -29 -3 -28L1 -13H11L14 -38L10 -41L12 -44L20 -42L23 -20L26 -14L18 -13L14 -7H-12C-12 -17 -26 -17 -26 -10Z" fill={flat ? undefined : color} />
      {box && <path d="M-36 -48H-16V-29H-36Z" fill={flat ? undefined : box} />}
      <path d="M-10 -32L4 -33L8 -14L14 -13V-9H3L-1 -25L-12 -26Z" fill={ink} />
      <path d="M-12 -28C-13 -41 -9 -49 -3 -50C2 -50 4 -46 3 -42L1 -28Z" fill={flat ? undefined : box ? "var(--teal)" : "var(--ground)"} />
      <path d="M-4 -47L1 -48L6 -40L15 -42V-38L4 -35Z" fill={ink} />
      <circle cx="0" cy="-56" r="7.4" fill={flat ? undefined : color} />
      {!flat && <path d="M1.5 -58.5H7.5V-53.5H1.5Z" fill={INK} />}
    </>
  );
}

/** A scooter is less than half as long as a car, and its rider's helmet is about as high as the car's roof. */
const SCOOTER_SCALE = 0.68;

/** One carriage of the metro. `METRO_CARRIAGE` is how far apart two of them are. */
export const METRO_CARRIAGE = 140;

function Metro({ color, nose, flat }: VehicleLook & { flat: boolean }) {
  const body = nose ? "M-68 -5V-46H34C54 -46 68 -28 68 -5Z" : "M-68 -5V-46H68V-5Z";
  return (
    <g transform={nose === "back" ? "scale(-1 1)" : undefined}>
      <path d={body} fill={flat ? undefined : color} />
      {!flat && (
        <>
          <path d="M-68 -16H66L68 -5H-68Z" fill="var(--teal)" />
          <path d={`M-60 -38H-36V-22H-60ZM-28 -38H-4V-22H-28ZM4 -38H28V-22H4Z${nose ? "M36 -38C46 -37 54 -31 58 -22H36Z" : "M36 -38H60V-22H36Z"}`} fill="var(--metro-glass)" />
        </>
      )}
    </g>
  );
}

const Shape = (props: VehicleLook & { flat: boolean }) =>
  props.kind === "metro" ? <Metro {...props} /> : props.kind === "scooter" ? <g transform={`scale(${SCOOTER_SCALE})`}><Scooter {...props} /></g> : <Car {...props} />;

/** One vehicle and its shadow. The shadow falls away from the sun, whichever way the vehicle faces. */
export function Vehicle({ toLeft, ...look }: VehicleLook & { toLeft: boolean }) {
  const facing = toLeft ? "scale(-1 1)" : undefined;
  return (
    <>
      <g className="cast"><g transform={facing}><Shape {...look} flat /></g></g>
      <g transform={facing}>
        {look.kind !== "metro" && <path className="headlight" d={look.kind === "scooter" ? "M15 -24L78 -10V2H52Z" : "M47 -20L130 -12V2H84Z"} fill="#ffd36b" />}
        <g className="vehicle-body"><Shape {...look} flat={false} /></g>
      </g>
    </>
  );
}
