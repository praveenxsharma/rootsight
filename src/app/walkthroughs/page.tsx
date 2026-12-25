import { SiteFrame } from "@/components/rootsight/Marketing";
import { ProductIndex } from "@/components/rootsight/ProductIndex";
import { WorkflowExplorer } from "@/components/rootsight/Workflow";
import { Investigation } from "@/components/rootsight/Investigation";
import "@/components/rootsight/home.css";
export const metadata = {
  title: "Guided walkthroughs | Rootsight",
  alternates: { canonical: "/walkthroughs" },
};
export default function Walkthroughs() {
  return (
    <SiteFrame darkHeader>
      <header className="dr-walk">
        <p className="dr-tag">Interactive library / Demonstration</p>
        <h1>Guided walkthroughs</h1>
        <p>
          Explore five workflows and follow a fictional investigation step by
          step.
        </p>
      </header>
      <ProductIndex />
      <WorkflowExplorer />
      <Investigation />
    </SiteFrame>
  );
}
