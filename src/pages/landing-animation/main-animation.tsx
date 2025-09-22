import { cn } from "@/lib/utils";

export type tmainAnimationProps = {
  rotation: number;
  height: number;
  width: number;
  circleHeight: number;
};

const MainAnimation = ({
  rotation,
  height,
  width,
  circleHeight,
}: tmainAnimationProps) => {
  return (
    <div
      style={{
        position: "absolute",
        rotate: rotation + "deg",
      }}
      className={cn("react-page")}
    >
      <div
        className="e o"
        style={{
          height: height,
          width: width,
        }}
      ></div>
      <div
        style={{
          height: height,
          width: width,
        }}
        className="e t"
      ></div>
      <div
        style={{
          height: height,
          width: width,
        }}
        className="e h"
      ></div>
      <div
        style={{
          height: circleHeight,
          width: circleHeight,
          aspectRatio: 1,
          zIndex: -10,
        }}
        className="i"
      ></div>
    </div>
  );
};

export default MainAnimation;
