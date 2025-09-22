const Home = () => {
  return (
    <div className="-mt-10 whitespace-nowrap absolute flex flex-col justify-center items-center h-full w-full">
      <div
        className="text-8xl"
        style={{
          animation: "fadeIn 15000ms ease-in forwards",
        }}
      >
        React JS
      </div>
      <div
        className="mt-4 text-5xl"
        style={{
          animation: "fadeInSecond 18000ms ease-in forwards",
        }}
      >
        The framework that has conqured the world
      </div>
    </div>
  );
};

export default Home;
