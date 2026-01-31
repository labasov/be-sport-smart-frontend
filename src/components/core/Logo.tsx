import Box from "@mui/material/Box";
import { useColorScheme } from "@mui/material/styles";
import * as React from "react";

const HEIGHT = 60;
const WIDTH = 60;

type Color = "dark" | "light";

export interface LogoProps {
  color?: Color;
  emblem?: boolean;
  height?: number;
  width?: number;
}

export function Logo({
  color = "dark",
  emblem,
  height = HEIGHT,
  width = WIDTH,
}: LogoProps): React.JSX.Element {
  let url: string;

  if (emblem) {
    url =
      color === "light"
        ? "/assets/logo-new-version.webp"
        : "/assets/logo-new-version.webp";
  } else {
    url =
      color === "light"
        ? "/assets/logo-new-version.webp"
        : "/assets/logo-new-version.webp";
  }

  return (
    <Box
      alt="logo"
      component="img"
      height={height}
      src={url}
      width={width}
      style={{ borderRadius: "50%", border: "3px solid #d7b162" }}
    />
  );
}

export interface DynamicLogoProps {
  colorDark?: Color;
  colorLight?: Color;
  emblem?: boolean;
  height?: number;
  width?: number;
}

// export function DynamicLogo({
//   colorDark = "light",
//   colorLight = "dark",
//   height = HEIGHT,
//   width = WIDTH,
//   ...props
// }: DynamicLogoProps): React.JSX.Element {
//   const { colorScheme } = useColorScheme();

//   const color = colorScheme === "dark" ? colorDark : colorLight;

//   return (
//     <div>
//       <Logo color={color} height={height} width={width} {...props} />
//       <p>BE</p>
//       <p>SPORT</p>
//       <p>SMART</p>
//     </div>
//   );
// }
export function DynamicLogo({
  colorDark = "light",
  colorLight = "dark",
  height = HEIGHT,
  width = WIDTH,
  ...props
}: DynamicLogoProps): React.JSX.Element {
  const { colorScheme } = useColorScheme();
  const color = colorScheme === "dark" ? colorDark : colorLight;

  return (
    <div
      style={{
        textAlign: "center",
        color: color === "light" ? "black" : "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textDecoration: "none",
      }}
    >
      <Logo color={color} height={height} width={width} {...props} />
      {/* <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        <span
          className="logo-text"
          style={{
            marginLeft: "0px",
            fontSize: height === 100 ? "24px" : "14px",
          }}
        >
          BE
        </span>
        <span
          className="logo-text"
          style={{
            marginLeft: "-5px",
            fontSize: height === 100 ? "24px" : "14px",
          }}
        >
          SPORT
        </span>
        <span
          className="logo-text"
          style={{
            marginLeft: "-10px",
            fontSize: height === 100 ? "24px" : "14px",
          }}
        >
          SMART
        </span>
      </div> */}
    </div>
  );
}
