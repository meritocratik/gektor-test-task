"use client";

import { useEffect, useMemo, useState } from "react";
import { buildOrderView } from "@/lib/order";
import { DEFAULT_STATE_KEY, isDemoStateKey } from "@/lib/states";
import type { DemoStateKey } from "@/lib/types";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Timeline } from "./Timeline";
import { Positions } from "./Positions";
import { Rail } from "./Rail";
import { MobileBar } from "./MobileBar";
import { DemoSwitcher } from "./DemoSwitcher";
import { Footer } from "./Footer";

/**
 * Страница заявки. Начальное демо-состояние читается из ?state=,
 * переключение обновляет URL без перезагрузки.
 */
export function OrderPage() {
  const [stateKey, setStateKey] = useState<DemoStateKey>(DEFAULT_STATE_KEY);

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("state");
    if (isDemoStateKey(value)) setStateKey(value);
  }, []);

  const view = useMemo(() => buildOrderView(stateKey), [stateKey]);

  const handleSelect = (key: DemoStateKey) => {
    setStateKey(key);
    const url = new URL(window.location.href);
    url.searchParams.set("state", key);
    window.history.replaceState(null, "", url.toString());
  };

  return (
    <div className="flex min-h-full flex-col pb-28 md:pb-24">
      <Header view={view} />
      <main className="flex-1">
        <Hero view={view} />
        <Timeline currentIndex={view.state.stepIndex} />
        <div className="mx-auto grid max-w-[78rem] gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-12 lg:py-14">
          <Positions view={view} />
          <Rail view={view} />
        </div>
      </main>
      <Footer view={view} />
      <MobileBar view={view} />
      <DemoSwitcher current={stateKey} onSelect={handleSelect} />
    </div>
  );
}
