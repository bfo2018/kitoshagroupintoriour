"use client";

import { useEffect, useState } from "react";

import { DeliveryEstimateCard } from "@/components/design/delivery-estimate-card";
import { DesignDetailPanel } from "@/components/design/design-detail-panel";
import { DesignGallery } from "@/components/design/design-gallery";
import type { CityTier } from "@/data/journey";
import {
  createDefaultSelection,
  toggleSelectionIncluded,
  updateSelectionQuantity,
  type FurnitureSelection,
} from "@/lib/pricing";
import { trackCategoryInterest } from "@/lib/personalization";
import type { Design } from "@/types";

type DesignDetailViewProps = {
  design: Design;
};

/** Interactive design detail — gallery + delivery under images, sticky actions panel. */
export function DesignDetailView({ design }: DesignDetailViewProps) {
  const [finishId, setFinishId] = useState(design.finishes[0]?.id ?? "");
  const [activeFurnitureId, setActiveFurnitureId] = useState<string | null>(
    null,
  );
  const [cityTier, setCityTier] = useState<CityTier>("metro");
  const [selection, setSelection] = useState<FurnitureSelection[]>(() =>
    createDefaultSelection(design.furniture),
  );

  useEffect(() => {
    trackCategoryInterest(design.categorySlug, 2);
  }, [design.categorySlug]);

  useEffect(() => {
    setSelection(createDefaultSelection(design.furniture));
    setFinishId(design.finishes[0]?.id ?? "");
    setActiveFurnitureId(null);
  }, [design._id, design.furniture, design.finishes]);

  return (
    <div className="mx-auto grid w-full max-w-[1600px] items-start gap-6 px-4 py-5 sm:px-6 md:grid-cols-12 md:gap-8 md:px-8 md:py-6 xl:gap-10 xl:px-10">
      <div className="min-w-0 space-y-4 md:col-span-7 xl:col-span-8">
        <DesignGallery
          design={design}
          activeFurnitureId={activeFurnitureId}
          onPinSelect={setActiveFurnitureId}
        />
        <DeliveryEstimateCard
          design={design}
          selection={selection}
          cityTier={cityTier}
          onCityTierChange={setCityTier}
        />
      </div>

      <div className="min-w-0 md:sticky md:top-24 md:col-span-5 xl:col-span-4">
        <DesignDetailPanel
          design={design}
          finishId={finishId}
          onFinishChange={setFinishId}
          selection={selection}
          onToggleItem={(id) =>
            setSelection((prev) => toggleSelectionIncluded(prev, id))
          }
          onQuantityChange={(id, qty) =>
            setSelection((prev) => updateSelectionQuantity(prev, id, qty))
          }
          activeFurnitureId={activeFurnitureId}
          onFurnitureSelect={setActiveFurnitureId}
        />
      </div>
    </div>
  );
}
