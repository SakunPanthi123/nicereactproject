import { useEffect, useState } from "react";

const useAnimation = () => {
  const [rotation, setRotation] = useState<number>(0);
  const [height, setHeight] = useState<number>(220);
  const [width, setWidth] = useState<number>(80);
  const [circleHeight, setCircleHeight] = useState<number>(40);

  useEffect(() => {
    const rotateInterval = setInterval(() => {
      setRotation((prev) => prev + 0.05);
      setHeight((prev) => {
        return prev + 0.55;
      });
      setWidth((prev) => {
        return prev + 0.2;
      });
      setCircleHeight((prev) => {
        return prev + 0.1;
      });
    }, 1);
    return () => {
      clearInterval(rotateInterval);
    };
  });

  return {
    rotation,
    height,
    width,
    circleHeight,
  };
};

export default useAnimation;
