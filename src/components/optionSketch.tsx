import type { ReactNode } from "react";
import { isFaced, type GroupId, type Picks } from "../data/options";
import JacketFront, {
  type Closure,
  type Front,
  type JacketFrontSpec,
  type Lapel,
  type LapelWidth,
  type Military,
  type Pockets,
  type Shoulder,
  type Trim,
  type Facing,
} from "../sketches/JacketFront";
import JacketBack, { type Lining, type Vents } from "../sketches/JacketBack";
import type { InsidePockets, LiningStyle } from "../sketches/JacketInside";
import Trousers, { type Hem, type Leg, type Pleats, type Rise, type TrouserSpec, type Waistband } from "../sketches/Trousers";
import { ConstructionPanel, SleeveCuff, TrouserBreak, Waistcoat, type Break, type Construction, type WaistcoatKind } from "../sketches/Details";

export function jacketSpec(picks: Picks): JacketFrontSpec {
  return {
    front: picks.front as Front,
    lapel: picks.lapel as Lapel,
    lapelWidth: picks.lapelWidth as LapelWidth,
    shoulder: picks.shoulder as Shoulder,
    pockets: picks.pockets as Pockets,
    ticket: picks.ticket === "yes",
    closure: picks.closure as Closure,
    trim: picks.trim as Trim,
    military: picks.military as Military,
    facing: picks.facing as Facing,
  };
}

export function backSpec(picks: Picks) {
  return {
    vents: picks.vents as Vents,
    stand: picks.lapel === "mandarin",
    belt: picks.military === "belt" || picks.military === "both",
  };
}

export function insideSpec(picks: Picks) {
  return {
    liningStyle: picks.liningStyle as LiningStyle,
    piping: picks.liningPiping === "yes",
    pockets: picks.insidePockets as InsidePockets,
    monogram: picks.monogram === "yes",
  };
}

export function trouserSpec(picks: Picks): TrouserSpec {
  return {
    rise: picks.rise as Rise,
    pleats: picks.pleats as Pleats,
    waistband: picks.waistband as Waistband,
    hem: picks.hem as Hem,
    leg: picks.leg as Leg,
    stripe: isFaced(picks),
  };
}

/**
 * The thumbnail for one option. It is drawn on the reader's current picks with only this
 * option swapped in, cropped to the part that changes, so the difference is the only difference.
 */
export function optionSketch(groupId: GroupId, optionId: string, picks: Picks): ReactNode {
  const p = { ...picks, [groupId]: optionId } as Picks;
  // A mandarin collar hides the lapel and front choices, so those rows are drawn on a notch lapel to stay comparable.
  if ((groupId === "front" || groupId === "lapelWidth") && p.lapel === "mandarin") p.lapel = "notch";
  const j = jacketSpec(p);
  const t = trouserSpec(p);
  switch (groupId) {
    case "front":
    case "closure":
      return <JacketFront {...j} highlight={["buttons"]} />;
    case "lapel":
    case "lapelWidth":
      return <JacketFront {...j} highlight={[optionId === "mandarin" ? "collar" : "lapel"]} viewBox="128 30 224 238" />;
    case "trim":
    case "facing":
      return <JacketFront {...j} viewBox="128 30 224 238" />;
    case "military":
      return <JacketFront {...j} highlight={["military"]} />;
    case "shoulder":
      return <JacketFront {...j} highlight={["shoulder"]} viewBox="232 38 190 156" />;
    case "pockets":
    case "ticket":
      return <JacketFront {...j} highlight={["pockets"]} viewBox="126 286 228 172" />;
    case "vents":
      return <JacketBack {...backSpec(p)} highlightVents />;
    case "cuffs":
      return <SleeveCuff working={optionId === "working"} />;
    case "lining":
      return <JacketBack {...backSpec(p)} lining={p.lining as Lining} />;
    case "construction":
      return <ConstructionPanel kind={optionId as Construction} />;
    case "rise":
      return <Trousers {...t} highlight={["rise"]} showNavel viewBox="30 10 240 196" />;
    case "pleats":
      return <Trousers {...t} highlight={["pleats"]} viewBox="36 14 228 186" />;
    case "waistband":
      return <Trousers {...t} viewBox="54 16 192 128" />;
    case "leg":
      return <Trousers {...t} />;
    case "hem":
      return <Trousers {...t} highlight={["hem"]} viewBox="30 356 240 128" />;
    case "brk":
      return <TrouserBreak kind={optionId as Break} cuffed={p.hem === "cuffed"} />;
    case "waistcoat":
      return optionId === "none" ? <Waistcoat ghost /> : <Waistcoat kind={optionId as WaistcoatKind} />;
    default:
      return null;
  }
}
