import * as React from "react";
import { Slider as SliderPrimitive } from "radix-ui";

interface SliderProps
  extends Omit<
    React.ComponentProps<typeof SliderPrimitive.Root>,
    "value" | "defaultValue" | "onValueChange"
  > {
  value: number[];
  onValueChange: (value: number[]) => void;
  thumbLabel?: string;
}

// Radix's accessible slider primitives, styled entirely through Sage
// tokens in global.css (no colour literals in component classes).
function Slider({
  className = "",
  value,
  onValueChange,
  min = 0,
  max = 100,
  thumbLabel,
  ...props
}: SliderProps) {
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      value={value}
      onValueChange={onValueChange}
      min={min}
      max={max}
      className={`rd-slider ${className}`.trim()}
      {...props}
    >
      <SliderPrimitive.Track data-slot="slider-track" className="rd-slider__track">
        <SliderPrimitive.Range data-slot="slider-range" className="rd-slider__range" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb
        data-slot="slider-thumb"
        aria-label={thumbLabel}
        className="rd-slider__thumb"
      />
    </SliderPrimitive.Root>
  );
}

export { Slider };
