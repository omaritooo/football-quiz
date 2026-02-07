import type { Formation, PitchPosition } from "@/types/missing-xi";

// Row 0 = GK (bottom), higher rows = more forward
// Position labels for each formation slot
export const formationPositions: Record<
  Formation,
  { position: PitchPosition; label: string }[]
> = {
  "4-3-3": [
    // GK
    { position: { row: 0, col: 0, totalInRow: 1 }, label: "GK" },
    // Defenders (4)
    { position: { row: 1, col: 0, totalInRow: 4 }, label: "LB" },
    { position: { row: 1, col: 1, totalInRow: 4 }, label: "CB" },
    { position: { row: 1, col: 2, totalInRow: 4 }, label: "CB" },
    { position: { row: 1, col: 3, totalInRow: 4 }, label: "RB" },
    // Midfielders (3)
    { position: { row: 2, col: 0, totalInRow: 3 }, label: "CM" },
    { position: { row: 2, col: 1, totalInRow: 3 }, label: "CM" },
    { position: { row: 2, col: 2, totalInRow: 3 }, label: "CM" },
    // Forwards (3)
    { position: { row: 3, col: 0, totalInRow: 3 }, label: "LW" },
    { position: { row: 3, col: 1, totalInRow: 3 }, label: "ST" },
    { position: { row: 3, col: 2, totalInRow: 3 }, label: "RW" },
  ],
  "4-4-2": [
    // GK
    { position: { row: 0, col: 0, totalInRow: 1 }, label: "GK" },
    // Defenders (4)
    { position: { row: 1, col: 0, totalInRow: 4 }, label: "LB" },
    { position: { row: 1, col: 1, totalInRow: 4 }, label: "CB" },
    { position: { row: 1, col: 2, totalInRow: 4 }, label: "CB" },
    { position: { row: 1, col: 3, totalInRow: 4 }, label: "RB" },
    // Midfielders (4)
    { position: { row: 2, col: 0, totalInRow: 4 }, label: "LM" },
    { position: { row: 2, col: 1, totalInRow: 4 }, label: "CM" },
    { position: { row: 2, col: 2, totalInRow: 4 }, label: "CM" },
    { position: { row: 2, col: 3, totalInRow: 4 }, label: "RM" },
    // Forwards (2)
    { position: { row: 3, col: 0, totalInRow: 2 }, label: "ST" },
    { position: { row: 3, col: 1, totalInRow: 2 }, label: "ST" },
  ],
  "3-5-2": [
    // GK
    { position: { row: 0, col: 0, totalInRow: 1 }, label: "GK" },
    // Defenders (3)
    { position: { row: 1, col: 0, totalInRow: 3 }, label: "CB" },
    { position: { row: 1, col: 1, totalInRow: 3 }, label: "CB" },
    { position: { row: 1, col: 2, totalInRow: 3 }, label: "CB" },
    // Midfielders (5)
    { position: { row: 2, col: 0, totalInRow: 5 }, label: "LWB" },
    { position: { row: 2, col: 1, totalInRow: 5 }, label: "CM" },
    { position: { row: 2, col: 2, totalInRow: 5 }, label: "CM" },
    { position: { row: 2, col: 3, totalInRow: 5 }, label: "CM" },
    { position: { row: 2, col: 4, totalInRow: 5 }, label: "RWB" },
    // Forwards (2)
    { position: { row: 3, col: 0, totalInRow: 2 }, label: "ST" },
    { position: { row: 3, col: 1, totalInRow: 2 }, label: "ST" },
  ],
  "4-2-3-1": [
    // GK
    { position: { row: 0, col: 0, totalInRow: 1 }, label: "GK" },
    // Defenders (4)
    { position: { row: 1, col: 0, totalInRow: 4 }, label: "LB" },
    { position: { row: 1, col: 1, totalInRow: 4 }, label: "CB" },
    { position: { row: 1, col: 2, totalInRow: 4 }, label: "CB" },
    { position: { row: 1, col: 3, totalInRow: 4 }, label: "RB" },
    // Defensive Mids (2)
    { position: { row: 2, col: 0, totalInRow: 2 }, label: "CDM" },
    { position: { row: 2, col: 1, totalInRow: 2 }, label: "CDM" },
    // Attacking Mids (3)
    { position: { row: 3, col: 0, totalInRow: 3 }, label: "LW" },
    { position: { row: 3, col: 1, totalInRow: 3 }, label: "CAM" },
    { position: { row: 3, col: 2, totalInRow: 3 }, label: "RW" },
    // Forward (1)
    { position: { row: 4, col: 0, totalInRow: 1 }, label: "ST" },
  ],
  "5-3-2": [
    // GK
    { position: { row: 0, col: 0, totalInRow: 1 }, label: "GK" },
    // Defenders (5)
    { position: { row: 1, col: 0, totalInRow: 5 }, label: "LWB" },
    { position: { row: 1, col: 1, totalInRow: 5 }, label: "CB" },
    { position: { row: 1, col: 2, totalInRow: 5 }, label: "CB" },
    { position: { row: 1, col: 3, totalInRow: 5 }, label: "CB" },
    { position: { row: 1, col: 4, totalInRow: 5 }, label: "RWB" },
    // Midfielders (3)
    { position: { row: 2, col: 0, totalInRow: 3 }, label: "CM" },
    { position: { row: 2, col: 1, totalInRow: 3 }, label: "CM" },
    { position: { row: 2, col: 2, totalInRow: 3 }, label: "CM" },
    // Forwards (2)
    { position: { row: 3, col: 0, totalInRow: 2 }, label: "ST" },
    { position: { row: 3, col: 1, totalInRow: 2 }, label: "ST" },
  ],
  "3-4-3": [
    // GK
    { position: { row: 0, col: 0, totalInRow: 1 }, label: "GK" },
    // Defenders (3)
    { position: { row: 1, col: 0, totalInRow: 3 }, label: "CB" },
    { position: { row: 1, col: 1, totalInRow: 3 }, label: "CB" },
    { position: { row: 1, col: 2, totalInRow: 3 }, label: "CB" },
    // Midfielders (4)
    { position: { row: 2, col: 0, totalInRow: 4 }, label: "LM" },
    { position: { row: 2, col: 1, totalInRow: 4 }, label: "CM" },
    { position: { row: 2, col: 2, totalInRow: 4 }, label: "CM" },
    { position: { row: 2, col: 3, totalInRow: 4 }, label: "RM" },
    // Forwards (3)
    { position: { row: 3, col: 0, totalInRow: 3 }, label: "LW" },
    { position: { row: 3, col: 1, totalInRow: 3 }, label: "ST" },
    { position: { row: 3, col: 2, totalInRow: 3 }, label: "RW" },
  ],
};

// Get the maximum row count for a formation (for layout calculations)
export function getFormationMaxRow(formation: Formation): number {
  const positions = formationPositions[formation];
  return Math.max(...positions.map((p) => p.position.row));
}

// Group positions by row for rendering
export function getFormationRows(
  formation: Formation,
): { position: PitchPosition; label: string }[][] {
  const positions = formationPositions[formation];
  const maxRow = getFormationMaxRow(formation);
  const rows: { position: PitchPosition; label: string }[][] = [];

  for (let row = 0; row <= maxRow; row++) {
    rows.push(positions.filter((p) => p.position.row === row));
  }

  return rows;
}
