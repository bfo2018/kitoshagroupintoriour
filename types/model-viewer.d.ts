import type * as React from "react";

type ModelViewerProps = React.HTMLAttributes<HTMLElement> & {
  src?: string;
  alt?: string;
  poster?: string;
  "ios-src"?: string;
  ar?: boolean | string;
  "ar-modes"?: string;
  "ar-scale"?: string;
  "ar-placement"?: string;
  "xr-environment"?: boolean | string;
  "camera-controls"?: boolean | string;
  "touch-action"?: string;
  "shadow-intensity"?: string | number;
  exposure?: string | number;
  "environment-image"?: string;
};

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": ModelViewerProps;
    }
  }
}

export {};
