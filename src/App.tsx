import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import EventsPage from "./pages/CalendarPage";
import Learn from "./pages/Learn";
import Booking from "./pages/Booking";
import BookingThanks from "./pages/BookingThanks";
import Services from "./pages/Services";
import TentsAndTonic from "./pages/TentsAndTonic";
import FitnessSoireeRecap from "./pages/FitnessSoireeRecap";
import WellnessAI from "./pages/WellnessAI";
import About from "./pages/About";
import Auth from "./pages/Auth";
import Admin from "./pages/Admin";
import MyEvents from "./pages/MyEvents";
import CreateEvent from "./pages/CreateEvent";
import EditEvent from "./pages/EditEvent";
import NotFound from "./pages/NotFound";
import JustMove from "./pages/JustMove";
import TechnogymConsultation from "./pages/TechnogymConsultation";

const App = () => (
  <TooltipProvider>
    <Toaster />
    <Sonner />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Services />} />
      <Route path="/events" element={<EventsPage />} />
      <Route path="/just-move" element={<JustMove />} />
      <Route path="/technogym-consultation" element={<TechnogymConsultation />} />
      <Route path="/calendar" element={<EventsPage />} />
      <Route path="/event/tents-and-tonic" element={<TentsAndTonic />} />
      <Route path="/tents-and-tonic-recap" element={<TentsAndTonic />} />
      <Route path="/fitness-soiree-recap" element={<FitnessSoireeRecap />} />
      <Route path="/wellness-ai" element={<WellnessAI />} />
      <Route path="/learn" element={<Learn />} />
      <Route path="/booking" element={<Booking />} />
      <Route path="/booking/thanks" element={<BookingThanks />} />
      <Route path="/about" element={<About />} />


      {/* Admin-only routes (kept; not surfaced in nav) */}
      <Route path="/auth" element={<Auth />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/my-events" element={<MyEvents />} />
      <Route path="/create-event" element={<CreateEvent />} />
      <Route path="/event/:id/edit" element={<EditEvent />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  </TooltipProvider>
);

export default App;
