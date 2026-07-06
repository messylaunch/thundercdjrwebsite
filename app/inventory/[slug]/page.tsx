import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { inventory } from "@/data/inventory";
import VDPView from "@/components/vdp/VDPView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return inventory.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = inventory.find((v) => v.slug === slug);

  if (!vehicle) {
    return { title: "Vehicle Not Found" };
  }

  return {
    title: `${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim} | Thunder CDJR`,
    description: vehicle.description,
  };
}

export default async function VehicleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const vehicle = inventory.find((v) => v.slug === slug);

  if (!vehicle) {
    notFound();
  }

  const similar = inventory
    .filter(
      (v) =>
        v.id !== vehicle.id &&
        (v.bodyStyle === vehicle.bodyStyle || v.make === vehicle.make),
    )
    .slice(0, 4);

  return <VDPView vehicle={vehicle} similar={similar} />;
}
