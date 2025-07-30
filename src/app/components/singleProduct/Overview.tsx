import { JSX } from "react";

type OverviewTabProps = {
  data: string | JSX.Element;
};

const OverviewTab = ({ data }: OverviewTabProps) => {
  return <p className="text-gray-600 max-2xl:text-base">{data}</p>;
};

export default OverviewTab;
