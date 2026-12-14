/*
 * src/App.jsx - the page map of the website.
 *
 * PURPOSE
 *   Says which page shows for which URL (React Router), and puts the Navbar
 *   on top and the API status in the footer of every page.
 *
 * HOW IT CONNECTS
 *   main.jsx renders <App /> inside <BrowserRouter> and <AuthProvider>.
 *   Pages are added here part by part (Part C: login pages, Part D: search).
 */
import { Route, Routes } from "react-router-dom";
import ApiStatus from "./components/ApiStatus";
import Navbar from "./components/Navbar";

function Welcome() {
  return (
    <section className="card">
      <h1>Find your bus in Dhaka</h1>
      <p className="muted">The search page comes in Part D. For now, check the footer: it should say API connected.</p>
    </section>
  );
}

function NotFound() {
  return <section className="card"><h1>Page not found</h1></section>;
}

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer"><ApiStatus /></footer>
    </>
  );
}