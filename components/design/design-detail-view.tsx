"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import { DesignDetailPanel } from "@/components/design/design-detail-panel";
import { DesignViewer, type ViewerMode } from "@/components/design/design-viewer";
import { trackCategoryInterest } from "@/lib/personalization";
import type { Design } from "@/types";

type DesignDetailViewProps = {
  design: Design;
};

/**
 * Client island coordinating finish state between the 3D viewer and sticky panel.
 */
export function DesignDetailView({ design }: DesignDetailViewProps) {
  const searchParams = useSearchParams();
  const [finishId, setFinishId] = useState(design.finishes[0]?.id ?? "");
  const [activeFurnitureId, setActiveFurnitureId] = useState<string | null>(
    null,
  );
  const [viewerMode, setViewerMode] = useState<ViewerMode>(
    searchParams.get("ar") === "1" ? "ar" : "3d",
  );

  const finish =
    design.finishes.find((f) => f.id === finishId) ?? design.finishes[0];

  useEffect(() => {
    trackCategoryInterest(design.categorySlug, 2);
  }, [design.categorySlug]);

  useEffect(() => {
    if (searchParams.get("ar") === "1") {
      setViewerMode("ar");
    }
  }, [searchParams]);

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-12 md:gap-10 md:px-8 md:py-14">
      <div className="md:col-span-7 lg:col-span-8">
        <DesignViewer
          design={design}
          finish={finish}
          mode={viewerMode}
          onModeChange={setViewerMode}
          activeHotspotId={activeFurnitureId}
          onHotspotSelect={setActiveFurnitureId}
          className="md:min-h-[36rem]"
        />
      </div>
      <div className="md:col-span-5 lg:col-span-4">
        <DesignDetailPanel
          design={design}
          finishId={finishId}
          onFinishChange={setFinishId}
          activeFurnitureId={activeFurnitureId}
          onFurnitureSelect={(id) => {
            setActiveFurnitureId(id);
            setViewerMode("3d");
          }}
          hasModel={Boolean(design.model?.url)}
          onRequestAr={() => setViewerMode("ar")}
        />
      </div>
    </div>
  );
}
