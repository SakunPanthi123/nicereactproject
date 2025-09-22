import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import PageOne from "./pages/page-one";
import Home from "./pages/homepage";
import PageTwo from "./pages/page-two";
import PageThree from "./pages/page-three";
import PageFour from "./pages/page-four";
import PageFive from "./pages/page-five";
import PageSix from "./pages/page-six";
import PageSeven from "./pages/page-seven";
import PageEight from "./pages/page-eight";
import PageNine from "./pages/page-nine";
import PageTen from "./pages/page-ten";
import MainAnimation from "./pages/landing-animation/main-animation";
import useAnimation from "./pages/landing-animation/hooks";

const App = () => {
  //states
  const { rotation, height, width, circleHeight } = useAnimation();

  return (
    <div className="relative flex flex-col h-full justify-center items-center overflow-hidden">
      <MainAnimation
        rotation={rotation}
        height={height}
        width={width}
        circleHeight={circleHeight}
      />
      <div className="absolute text-white top-2 p-2">
        <BrowserRouter>
          <nav className="flex [&_a]:z-50 flex-wrap  [&_a]:bg-white [&_a]:transition-all [&_a]:duration-300  gap-2.5 text-gray-600 [&_a]:rounded-md [&_a]:hover:bg-gray-400 [&_a]:py-1 [&_a]:px-3 ">
            <Link to="/">Home</Link>
            <Link to="/page-one">Page One</Link>
            <Link to="/page-two">Page Two</Link>
            <Link to="/page-three">Page Three</Link>
            <Link to="/page-four">Page Four</Link>
            <Link to="/page-five">Page Five</Link>
            <Link to="/page-six">Page Six</Link>
            <Link to="/page-seven">Page Seven</Link>
            <Link to="/page-eight">Page Eight</Link>
            <Link to="/page-nine">Page Nine</Link>
            <Link to="/page-ten">Page Ten</Link>
          </nav>
          <div className="main-page">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/page-one" element={<PageOne />} />
              <Route path="/page-two" element={<PageTwo />} />
              <Route path="/page-three" element={<PageThree />} />
              <Route path="/page-four" element={<PageFour />} />
              <Route path="/page-five" element={<PageFive />} />
              <Route path="/page-six" element={<PageSix />} />
              <Route path="/page-seven" element={<PageSeven />} />
              <Route path="/page-eight" element={<PageEight />} />
              <Route path="/page-nine" element={<PageNine />} />
              <Route path="/page-ten" element={<PageTen />} />
            </Routes>
          </div>
        </BrowserRouter>
      </div>
    </div>
  );
};

export default App;
