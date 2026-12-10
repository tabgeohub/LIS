import HeaderTabs from "./Head/HeaderTabs";
import Body from "./Body";
import { useEffect, useRef, useState } from "react";
import { useTabState } from "hooks/zustand/ui";

export default function Home() {
  const headerRef = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState(0);

  const { selectedPage } = useTabState();

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const measure = () => setHeaderHeight(header.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    return () => observer.disconnect();
  }, [selectedPage]);

  const bodyStyle = {
    height: `calc(100vh - ${headerHeight}px)`,
  };

  return (
    <div className="h-screen overflow-hidden">
      <div ref={headerRef}>
        <HeaderTabs />
      </div>

      <div style={bodyStyle}>
        <Body bodyStyle={bodyStyle} />
      </div>
    </div>
  );
}
