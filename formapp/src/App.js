import { Routes, Route } from "react-router-dom";
import { useEffect, useState, } from "react";

import Preloader from "./Components/Preloader/Preloader";
import Mainlayout from "./Layout/Mainlayout.jsx";
import Hammer from "./Pages/Hammer/Hammmer.jsx";
import Airline from "./Pages/Airlines/Airlines.js";
import Campaign from "./Pages/Campaign/Campaign.jsx"; 
import Explore from "./Pages/Explore/Explore.jsx";     
import Native from "./Pages/Native/Native.jsx";
import NotFound from "./Pages/Notfound/Notfound.jsx";
import Api from "./Pages/Apicall/Api.jsx";
import Stud from "./Pages/Students/Stud.jsx";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Preloader loading />;

  return (
    <Routes>
      <Route element={<Mainlayout />}>
        <Route index element={<Hammer />} />
        <Route path="stories" element={<Airline />} />
        <Route path="campaigns" element={<Campaign />} />
        <Route path="explore" element={<Explore />} />
        <Route path="native" element={<Native />} />
        <Route path ="api" element ={<Api />} />
        <Route path = "food" element ={<Stud />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
