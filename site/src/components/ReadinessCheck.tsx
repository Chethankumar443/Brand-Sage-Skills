import { useMemo, useState, type CSSProperties } from "react";
import { Slider } from "@/components/ui/slider";
import {
  readinessDimensions,
  readinessSample,
  type ReadinessDimension,
} from "@/data/site";

type Scores = Record<ReadinessDimension["key"], number>;

const EMPTY: Scores = {
  access: 0,
  answerFit: 0,
  evidence: 0,
  entity: 0,
  presence: 0,
};

function bandFor(total: number) {
  if (total === 0) {
    return {
      name: "Not scored",
      tone: "none",
      line: "Move a slider for each dimension you have actually checked. Leave the rest at zero and say so.",
    };
  }
  if (total >= 85) {
    return {
      name: "Strong",
      tone: "strong",
      line: "Ready to be found, understood and cited. Keep rechecking the facts that drift.",
    };
  }
  if (total >= 70) {
    return {
      name: "Solid, with clear gaps",
      tone: "solid",
      line: "The foundations are in place. Fix the weakest dimension first.",
    };
  }
  if (total >= 50) {
    return {
      name: "Weak",
      tone: "weak",
      line: "The foundations are incomplete, so fixes will not compound yet.",
    };
  }
  return {
    name: "Critical",
    tone: "critical",
    line: "Start with access: if crawlers cannot reach the page, nothing else counts.",
  };
}

export default function ReadinessCheck() {
  const [scores, setScores] = useState<Scores>(EMPTY);
  const [isSample, setIsSample] = useState(false);

  const total = useMemo(
    () => readinessDimensions.reduce((sum, dim) => sum + scores[dim.key], 0),
    [scores],
  );
  const band = bandFor(total);

  const setScore = (key: ReadinessDimension["key"], value: number) => {
    setScores((prev) => ({ ...prev, [key]: value }));
    setIsSample(false);
  };

  const loadSample = () => {
    setScores({ ...readinessSample });
    setIsSample(true);
  };

  const reset = () => {
    setScores(EMPTY);
    setIsSample(false);
  };

  return (
    <div className="readiness-card">
      <div className="readiness-card__head">
        <div>
          <p className="readiness-card__file">references/visibility-audit.md</p>
          <h3 className="readiness-card__title">Readiness worksheet</h3>
        </div>
        {isSample && <span className="readiness-card__flag">Example values</span>}
      </div>

      <div className="readiness-card__result">
        <div className="progress-ring-wrapper">
          <progress
            value={total}
            max={100}
            aria-label="Answer Readiness Score"
            aria-valuetext={`${total} out of 100`}
            className="progress-ring"
            style={{ "--value": total } as CSSProperties}
          />
          <div className="progress-ring-content" aria-hidden="true">
            <span className="readiness-card__total num">{total}</span>
            <span className="readiness-card__max">/ 100</span>
          </div>
        </div>
        <div className="readiness-card__verdict" role="status" aria-live="polite">
          <p className="readiness-card__band" data-tone={band.tone}>
            {band.name}
          </p>
          <p className="readiness-card__line">{band.line}</p>
        </div>
      </div>

      <div
        className="readiness-scale"
        style={{ "--total": total } as CSSProperties}
        aria-hidden="true"
      >
        <div className="readiness-scale__track">
          <span className="readiness-scale__marker" />
        </div>
        <div className="readiness-scale__labels">
          <span className="is-first">0</span>
          <span style={{ left: "50%" }}>50</span>
          <span style={{ left: "70%" }}>70</span>
          <span style={{ left: "85%" }}>85</span>
          <span className="is-last">100</span>
        </div>
      </div>

      <div className="readiness-card__sliders">
        {readinessDimensions.map((dim) => (
          <div className="rd" key={dim.key}>
            <div className="rd__top">
              <span className="rd__name">{dim.name}</span>
              <span className="rd__value num">
                {scores[dim.key]}
                <span> / {dim.max}</span>
              </span>
            </div>
            <Slider
              value={[scores[dim.key]]}
              min={0}
              max={dim.max}
              step={1}
              onValueChange={(value) => setScore(dim.key, value[0] ?? 0)}
              thumbLabel={`${dim.name} points earned, 0 to ${dim.max}`}
            />
            <p className="rd__hint">{dim.hint}</p>
          </div>
        ))}
      </div>

      <div className="readiness-card__actions">
        <button type="button" className="btn btn--small btn--ghost-dark" onClick={loadSample}>
          Load example
        </button>
        <button
          type="button"
          className="btn btn--small btn--quiet-dark"
          onClick={reset}
          disabled={total === 0}
        >
          Reset
        </button>
        <p className="readiness-card__fine">
          A worksheet, not a verdict. In a real audit, points are earned only
          where an evidence ID supports them, and Presence is left not measured
          unless a probe ran.
        </p>
      </div>
    </div>
  );
}
