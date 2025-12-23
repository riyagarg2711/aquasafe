"use client";
import { useState } from "react";
import OverviewTab from "./Overview";
import Features from "./Features";
import Specification from "./Specification";

type TabData = {
  [key: string]: any;
};

const componentMap: Record<string, React.FC<{ data: any }>> = {
  Overview: OverviewTab,
  "Installation Requirement": Features,
  "Operation Modes": Features,
  Features: Features,
  Specifications: Specification,
};

const TabContainer = ({ tabs }: { tabs: TabData }) => {
  const tabKeys = Object.keys(tabs);
  const [currentTab, setCurrentTab] = useState(tabKeys[0] || "");

  const CurrentComponent = componentMap[currentTab];

  return (
    <>
      {/* Tab Navigation */}
      <div className="flex mb-6 mt-4 lg:mt-10 border-b-2 border-b-gray-300 overflow-x-auto scrollbar-hide whitespace-nowrap ">
        {tabKeys.map((tabKey) => (
          <button
            key={tabKey}
            className={`px-3 2xl:px-6 py-2 border-b-2 text-black text-base 2xl:text-lg cursor-pointer whitespace-nowrap ${
              currentTab === tabKey
                ? "border-b-secondary text-secondary bg-[#00C2E90D]"
                : "border-b-transparent"
            }`}
            onClick={() => setCurrentTab(tabKey)}
          >
            {tabKey}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {CurrentComponent && <CurrentComponent data={tabs[currentTab]} />}
    </>
  );
};

export default TabContainer;
