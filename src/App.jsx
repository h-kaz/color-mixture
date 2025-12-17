import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import { parse, lab, formatHex, clampChroma } from "culori";

// culori helpers
// use parse -> lab -> formatHex pipeline (stable, recommended)

// UUID generator fallback for environments without crypto.randomUUID
const generateUUID = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // Fallback for older browsers or non-https contexts
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

const defaultColor = () => ({
  id: generateUUID(),
  color: "#ff0000",
  weight: 50, // g
});

export default function App() {
  const [colors, setColors] = useState([defaultColor(), defaultColor()]);
  const [mixedColor, setMixedColor] = useState("#000000");

  // 重さ合計（g）
  const totalWeight = colors.reduce((sum, c) => sum + c.weight, 0);

  // ===== Lab 加重平均による混色 =====
  useEffect(() => {
    if (colors.length < 2 || totalWeight === 0) return;

    let L = 0;
    let A = 0;
    let B = 0;

    colors.forEach((c) => {
      const ratio = c.weight / totalWeight;
      const parsed = parse(c.color);
      if (!parsed) return;

      const labColor = lab(parsed);
      if (!labColor) return;

      L += labColor.l * ratio;
      A += labColor.a * ratio;
      B += labColor.b * ratio;
    });

    const mixedLab = clampChroma({
      mode: "lab",
      l: L,
      a: A,
      b: B,
    });

    setMixedColor(formatHex(mixedLab));
  }, [colors, totalWeight]);

  const updateColor = (id, key, value) => {
    setColors((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [key]: value } : c))
    );
  };

  const addColor = () => {
    if (colors.length >= 5) return;
    setColors([...colors, defaultColor()]);
  };

  const removeColor = (id) => {
    if (colors.length <= 2) return;
    setColors(colors.filter((c) => c.id !== id));
  };

  return (
    <div className="min-h-screen bg-neutral-100 p-4">
      <h1 className="text-xl font-semibold mb-4">カラー剤 混合シミュレーター</h1>

      <div className="space-y-3">
        {colors.map((c) => (
          <motion.div key={c.id} layout>
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-4 flex items-center gap-3">
                <input
                  type="color"
                  value={c.color}
                  onChange={(e) => updateColor(c.id, "color", e.target.value)}
                  className="w-12 h-12 rounded-xl border"
                />

                <div className="flex-1">
                  <input
                    type="range"
                    min={1}
                    max={100}
                    value={c.weight}
                    onChange={(e) =>
                      updateColor(c.id, "weight", Number(e.target.value))
                    }
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-neutral-500 mt-1">
                    <span>重さ: {c.weight} g</span>
                    <span>
                      {totalWeight > 0
                        ? ((c.weight / totalWeight) * 100).toFixed(1)
                        : 0}
                      %
                    </span>
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeColor(c.id)}
                  disabled={colors.length <= 2}
                >
                  <Trash2 size={18} />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Button
        className="w-full mt-4 rounded-2xl"
        onClick={addColor}
        disabled={colors.length >= 5}
      >
        <Plus className="mr-2" /> カラー剤を追加
      </Button>

      <Card className="mt-6 rounded-2xl">
        <CardContent className="p-4">
          <div className="text-sm mb-2">混合結果</div>
          <div
            className="h-20 rounded-xl border"
            style={{ backgroundColor: mixedColor }}
          />
          <div className="text-xs mt-2 text-neutral-600">{mixedColor}</div>
        </CardContent>
      </Card>
    </div>
  );
}
