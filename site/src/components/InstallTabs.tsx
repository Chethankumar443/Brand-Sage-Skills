import { useRef, useState, type KeyboardEvent } from "react";
import CopyButton from "@/components/CopyButton";
import { Button } from "@/components/ui/button";
import { Frame, FramePanel } from "@/components/ui/frame";
import { quickInstall } from "@/data/site";

export default function InstallTabs() {
  const [active, setActive] = useState(0);
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);

  const focusTab = (index: number) => {
    const next = (index + quickInstall.length) % quickInstall.length;
    setActive(next);
    tabsRef.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      focusTab(index + 1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      focusTab(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusTab(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusTab(quickInstall.length - 1);
    }
  };

  return (
    <Frame className="install-tabs">
      <div className="install-tabs__list" role="tablist" aria-label="Install routes">
        {quickInstall.map((route, index) => (
          <Button
            key={route.id}
            ref={(el: HTMLButtonElement | null) => {
              tabsRef.current[index] = el;
            }}
            type="button"
            role="tab"
            variant="pill"
            size="sm"
            active={active === index}
            id={`install-tab-${route.id}`}
            aria-selected={active === index}
            aria-controls={`install-panel-${route.id}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            {route.label}
          </Button>
        ))}
      </div>

      {quickInstall.map((route, index) => (
        <FramePanel
          key={route.id}
          className="install-tabs__panel-wrap"
        >
          <div
            role="tabpanel"
            id={`install-panel-${route.id}`}
            aria-labelledby={`install-tab-${route.id}`}
            hidden={active !== index}
            className="install-tabs__panel"
          >
            <p className="install-tabs__route">{route.kicker}</p>
            <div className="install-tabs__lines">
              {route.lines.map((line, lineIndex) => (
                <div className="cmd" key={lineIndex}>
                  {line.label && <p className="cmd__label">{line.label}</p>}
                  <div className="cmd__row">
                    <pre className="cmd__code">
                      <code>{line.command}</code>
                    </pre>
                    {!line.command.includes("→") && (
                      <CopyButton
                        text={line.command}
                        label="Copy"
                        copiedLabel="Copied"
                        variant="dark"
                        className="cmd__copy"
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
            <p className="install-tabs__note">{route.note}</p>
          </div>
        </FramePanel>
      ))}
    </Frame>
  );
}
