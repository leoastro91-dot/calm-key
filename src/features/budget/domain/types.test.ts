import { describe, expect, it } from "vitest";
import { BLOCK_ORDER, blockTarget } from "./types";

const profile = {
  monthly_income: 4_701_200,
  needs_pct: 55.5,
  wants_pct: 20,
  construction_pct: 24.5,
};

describe("objetivos con ingresos reales del período", () => {
  it("distribuye siete millones en 55,5%, 20% y 24,5%, sin usar el ingreso anterior", () => {
    const targets = BLOCK_ORDER.map((block) => blockTarget(block, profile, 7_000_000));
    expect(targets[0]).toBeCloseTo(3_885_000, 2);
    expect(targets[1]).toBeCloseTo(1_400_000, 2);
    expect(targets[2]).toBeCloseTo(1_715_000, 2);
    expect(targets.reduce((sum, target) => sum + target, 0)).toBeCloseTo(7_000_000, 2);
  });

  it("recalcula al cambiar el ingreso registrado y no arrastra el del perfil", () => {
    expect(blockTarget("needs", profile, 0)).toBe(0);
    expect(blockTarget("needs", profile, 8_000_000)).toBeCloseTo(4_440_000, 2);
    expect(blockTarget("needs", profile, 7_000_000)).toBeCloseTo(3_885_000, 2);
  });
});