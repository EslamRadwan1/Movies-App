import { useEffect, useState } from "react";

type TabsProps = {
  tabs: {
    title: string;
    content: React.ReactNode;
  }[];
  watchMode: boolean;
  resetWatchMode: () => void;
};

export default function Tabs({ tabs, watchMode, resetWatchMode }: TabsProps) {
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    if (watchMode) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActiveTab(1);
      resetWatchMode();
    }
  }, [watchMode, resetWatchMode]);

  return (
    <section className="section-settings -mt-15">
      {/* Tabs Title */}
      <div className="sticky top-20 z-21 flex items-center border-b border-border-strong bg-background select-none overflow-x-auto scrollbar-none">
        {tabs.map(({ title }, index) => (
          <button
            key={title + index}
            onClick={() => setActiveTab(index)}
            className={`p-4 text-sm font-medium capitalize cursor-pointer relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-accent after-content-[''] after:transition-all after:duration-300 hover:text-accent ${activeTab === index ? "text-accent after:w-full" : "text-muted-foreground after:w-0"}`}
          >
            {title || `Tab ${index + 1}`}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="py-6 text-[15px]">{tabs[activeTab].content}</div>
    </section>
  );
}
