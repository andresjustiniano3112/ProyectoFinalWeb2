import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Home from "../pages/Home";

import PrivateRoute from "../components/PrivateRoute";
import RoleRoute from "../components/RoleRoute";

import ParticipantDashboard from "../pages/participant/Dashboard";
import OrganizerDashboard from "../pages/organizer/Dashboard";
import ValidateQR from "../pages/validator/ValidateQR";
import AdminUsers from "../pages/admin/UserList";
import PublicEventList from "../pages/public/EventList";
import PublicEventDetail from "../pages/public/EventDetail";
import ParticipantEventList from "../pages/participant/EventList";
import MyInscriptions from "../pages/participant/MyInscriptions";
import ShowQR from "../pages/participant/ShowQR";
import EventForm from "../pages/organizer/EventForm";
import OrganizerEventList from "../pages/organizer/EventList";
import OrganizerInscriptions from "../pages/organizer/Inscriptions";
import OrganizerReport from "../pages/organizer/Report";




const AppRouter = () => {
  return (
      <Routes>
        {/* públicas */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/public/events" element={<PublicEventList />} />
        <Route path="/public/events/:id" element={<PublicEventDetail />} />


        {/* home inteligente */}
        <Route path="/" element={<Home />} />

        {/* PARTICIPANT */}
        <Route
          path="/participant"
          element={
            <PrivateRoute>
              <RoleRoute allowedRoles={["PARTICIPANT"]}>
                <ParticipantDashboard />
              </RoleRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/participant/events"
          element={
            <PrivateRoute>
              <RoleRoute allowedRoles={["PARTICIPANT"]}>
                <ParticipantEventList />
              </RoleRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/participant/inscriptions"
          element={
            <PrivateRoute>
              <RoleRoute allowedRoles={["PARTICIPANT"]}>
                <MyInscriptions />
              </RoleRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/participant/qr/:id"
          element={
            <PrivateRoute>
              <RoleRoute allowedRoles={["PARTICIPANT"]}>
                <ShowQR />
              </RoleRoute>
            </PrivateRoute>
          }
        />



        {/* ORGANIZER */}
        <Route
          path="/organizer"
          element={
            <PrivateRoute>
              <RoleRoute allowedRoles={["ORGANIZER"]}>
                <OrganizerDashboard />
              </RoleRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/organizer/create"
          element={
            <PrivateRoute>
              <RoleRoute allowedRoles={["ORGANIZER"]}>
                <EventForm />
              </RoleRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/organizer/events"
          element={
            <PrivateRoute>
              <RoleRoute allowedRoles={["ORGANIZER"]}>
                <OrganizerEventList />
              </RoleRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/organizer/events/:id/inscriptions"
          element={
            <PrivateRoute>
              <RoleRoute allowedRoles={["ORGANIZER"]}>
                <OrganizerInscriptions />
              </RoleRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/organizer/events/:id/report"
          element={
            <PrivateRoute>
              <RoleRoute allowedRoles={["ORGANIZER"]}>
                <OrganizerReport />
              </RoleRoute>
            </PrivateRoute>
          }
        />






        {/* VALIDATOR */}
        <Route
          path="/validator"
          element={
            <PrivateRoute>
              <RoleRoute allowedRoles={["VALIDATOR"]}>
                <ValidateQR />
              </RoleRoute>
            </PrivateRoute>
          }
        />









        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <RoleRoute allowedRoles={["ADMIN"]}>
                <AdminUsers />
              </RoleRoute>
            </PrivateRoute>
          }
        />

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
  );
};

export default AppRouter;
