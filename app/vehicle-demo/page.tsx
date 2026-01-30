"use client";

import { Button } from "@santakrishnan/bolt-design";
import Link from "next/link";
import {
  type VehicleType,
  VehicleTypeSelector,
} from "@/components/blocks/vehicle-type-selector";

const mockVehicles: VehicleType[] = [
  {
    id: "sedan",
    name: "Sedan",
    description: "Perfect for city commuting",
    image: "/vehicles/sedan-6af7f5.png",
  },
  {
    id: "suv",
    name: "SUV",
    description: "Family-friendly spacious",
    image: "/vehicles/suv.png",
  },
  {
    id: "truck",
    name: "Pickup Truck",
    description: "Heavy-duty workhorse",
    image: "/vehicles/truck.png",
    highlighted: true,
  },
  {
    id: "coupe",
    name: "Coupe",
    description: "Sporty two-door style",
    image: "/vehicles/coupe.png",
  },
  {
    id: "hatchback",
    name: "Hatchback",
    description: "Compact and efficient",
    image: "/vehicles/hatchback.png",
  },
  {
    id: "wagon",
    name: "Station Wagon",
    description: "Cargo space champion",
    image: "/vehicles/wagon.png",
  },
  {
    id: "van",
    name: "Minivan",
    description: "Ultimate family hauler",
    image: "/vehicles/van.png",
    highlighted: true,
  },
  {
    id: "convertible",
    name: "Convertible",
    description: "Open-air driving fun",
    image: "/vehicles/convertible-7e8378.png",
  },
];

export default function VehicleDemoPage() {
  const handleVehicleSelect = (vehicleId: string) => {
    console.log("Selected vehicle:", vehicleId);
  };

  return (
    <div className="flex min-h-screen flex-col gap-8 p-4 pt-10">
      <div className="flex items-center justify-between">
        <h1 className="font-bold text-4xl">Vehicle Type Selector Demo</h1>
        <Link href="/">
          <Button variant="outline">Back to Home</Button>
        </Link>
      </div>

      <div className="flex flex-col gap-4">
        <p className="text-lg text-muted-foreground">
          Interactive vehicle type selector component from the Bolt Design
          registry. Click on any vehicle to select it.
        </p>
      </div>

      <VehicleTypeSelector
        desktopColumns={4}
        mobileColumns={2}
        onSelect={handleVehicleSelect}
        title="Choose Your Perfect Vehicle"
        vehicles={mockVehicles}
      />
    </div>
  );
}
