import type { Metadata } from "next";
import GarageView from "@/components/account/GarageView";

export const metadata: Metadata = {
  title: "My Garage",
  description:
    "Your personal Garage at Thunder CDJR: saved vehicles, saved searches, recently viewed rigs, and a trade-in value estimator, saved right to this browser.",
};

export default function AccountPage() {
  return <GarageView />;
}
