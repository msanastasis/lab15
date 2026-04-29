import { BrowserRouter, Route, Routes } from "react-router";
import { HomeLayout } from "./components/layouts/HomeLayout";
import { News, Contacts, About } from "./pages";
import { NotFound } from "./components/error/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeLayout />}>
          <Route path="news" element={<News />} />
          <Route path="about" element={<About />} />
          <Route path="contacts" element={<Contacts />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
