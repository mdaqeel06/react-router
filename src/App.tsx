import { type JSX } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Navbar from "./Navbar";

type Route = "Home" | "About" | "Contact";

const pages: Record<Route, () => JSX.Element> = {
  Home: () => (
    <>
      <Navbar />
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-6">
        <div className="mb-6 text-7xl">🏠</div>
        <h1 className="text-5xl font-black tracking-tight text-stone-900 mb-4">
          Welcome Home
        </h1>
        <p className="text-lg text-stone-500 max-w-md leading-relaxed">
          A clean, minimal starting point. Everything you need, nothing you
          don't.
        </p>
        <div className="mt-10 w-24 h-1 bg-amber-400 rounded-full" />
      </div>
    </>
  ),
  About: () => (
    <>
      <Navbar />
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-6">
        <div className="mb-6 text-7xl">✦</div>
        <h1 className="text-5xl font-black tracking-tight text-stone-900 mb-4">
          About Us
        </h1>
        <p className="text-lg text-stone-500 max-w-md leading-relaxed">
          We craft intentional experiences — built with care, designed with
          purpose, shipped with pride.
        </p>
        <div className="mt-10 w-24 h-1 bg-amber-400 rounded-full" />
      </div>
    </>
  ),
  Contact: () => (
    <>
      <Navbar />
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-6">
        <div className="mb-6 text-7xl">✉️</div>
        <h1 className="text-5xl font-black tracking-tight text-stone-900 mb-4">
          Get In Touch
        </h1>
        <p className="text-lg text-stone-500 max-w-md leading-relaxed">
          Have a question or an idea? We're all ears. Reach out and let's build
          something great together.
        </p>
        <div className="mt-10 w-24 h-1 bg-amber-400 rounded-full" />
      </div>
    </>
  ),
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" Component={pages["Home"]} />
        <Route path="/about" Component={pages["About"]} />
        <Route path="/contact" Component={pages["Contact"]} />
      </Routes>
    </BrowserRouter>
  );
}
