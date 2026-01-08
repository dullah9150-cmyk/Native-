import { Routes, Route } from "react-router-dom";
import { useEffect, useState, lazy, Suspense } from "react";

import Preloader from "./Components/Preloader/Preloader";
import Mainlayout from "./Layout/Mainlayout.jsx";

// Lazy-loaded pages
const Hammer = lazy(() => import("./Pages/Hammer/Hammmer.jsx"));
const Airline = lazy(() => import("./Pages/Airlines/Airlines.js"));
const Campaign = lazy(() => import("./Pages/Campaign/Campaign.jsx"));
const Explore = lazy(() => import("./Pages/Explore/Explore.jsx"));
const Native = lazy(() => import("./Pages/Native/Native.jsx"));
const Api = lazy(() => import("./Pages/Apicall/Api.jsx"));
const Stud = lazy(() => import("./Pages/Students/Stud.jsx"));
const NotFound = lazy(() => import("./Pages/Notfound/Notfound.jsx"));

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Initial app loader
  if (loading) return <Preloader />;

  return (
    <Suspense fallback={<Preloader />}>
      <Routes>
        <Route element={<Mainlayout />}>
          <Route index element={<Hammer />} />
          <Route path="stories" element={<Airline />} />
          <Route path="campaigns" element={<Campaign />} />
          <Route path="explore" element={<Explore />} />
          <Route path="native" element={<Native />} />
          <Route path="api" element={<Api />} />
          <Route path="food" element={<Stud />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
