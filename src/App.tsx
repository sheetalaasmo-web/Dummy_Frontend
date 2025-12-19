// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { AuthProvider } from "@/contexts/AuthContext";
// import { ThemeProvider } from "@/contexts/ThemeContext";
// import { initializeSeedData } from "@/utils/seedData";
// import Layout from "@/components/layout/Layout";
// import ProtectedRoute from "@/components/auth/ProtectedRoute";
// import LoginPage from "@/components/auth/LoginPage";
// import Index from "./pages/Index";
// import Module1Page from "./pages/Module1";
// import Module1Listing from "./pages/Module1/Listing";
// import Module2Page from "./pages/Module2";
// import Module2Listing from "./pages/Module2/Listing";
// import Module3Page from "./pages/Module3";
// import Module3Listing from "./pages/Module3/Listing";
// import Settings from "./pages/Settings";
// import Users from "./pages/Users";
// import NotFound from "./pages/NotFound";

// // Initialize seed data on app load
// initializeSeedData();

// const queryClient = new QueryClient();

// const App = () => (
//   <QueryClientProvider client={queryClient}>
//     <ThemeProvider>
//       <AuthProvider>
//         <TooltipProvider>
//           <Toaster />
//           <Sonner position="top-right" richColors />
//           <BrowserRouter>
//             <Routes>
//               <Route path="/login" element={<LoginPage />} />

//               <Route element={
//                 <ProtectedRoute>
//                   <Layout />
//                 </ProtectedRoute>
//               }>
//                 <Route path="/" element={<Index />} />

//                 <Route path="/module1" element={
//                   <ProtectedRoute requiredModule="module1">
//                     <Module1Page />
//                   </ProtectedRoute>
//                 } />
//                 <Route path="/module1/listing" element={
//                   <ProtectedRoute requiredModule="module1">
//                     <Module1Listing />
//                   </ProtectedRoute>
//                 } />

//                 <Route path="/module2" element={
//                   <ProtectedRoute requiredModule="module2">
//                     <Module2Page />
//                   </ProtectedRoute>
//                 } />
//                 <Route path="/module2/listing" element={
//                   <ProtectedRoute requiredModule="module2">
//                     <Module2Listing />
//                   </ProtectedRoute>
//                 } />

//                 <Route path="/module3" element={
//                   <ProtectedRoute requiredModule="module3">
//                     <Module3Page />
//                   </ProtectedRoute>
//                 } />
//                 <Route path="/module3/listing" element={
//                   <ProtectedRoute requiredModule="module3">
//                     <Module3Listing />
//                   </ProtectedRoute>
//                 } />

//                 <Route path="/settings" element={
//                   <ProtectedRoute requiredModule="settings">
//                     <Settings />
//                   </ProtectedRoute>
//                 } />

//                 <Route path="/users" element={
//                   <ProtectedRoute requiredModule="users">
//                     <Users />
//                   </ProtectedRoute>
//                 } />
//               </Route>

//               <Route path="*" element={<NotFound />} />
//             </Routes>
//           </BrowserRouter>
//         </TooltipProvider>
//       </AuthProvider>
//     </ThemeProvider>
//   </QueryClientProvider>
// );

// export default App;




import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Layout from "@/components/layout/Layout";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import LoginPage from "@/components/auth/LoginPage";
import Index from "./pages/Index";
import Module1Page from "./pages/Module1";
import Module1Listing from "./pages/Module1/Listing";
import Module2Page from "./pages/Module2";
import Module2Listing from "./pages/Module2/Listing";
import Module3Page from "./pages/Module3";
import Module3Listing from "./pages/Module3/Listing";
import Settings from "./pages/Settings";
import UsersPage from "./pages/Users"; // Renamed for clarity
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AuthProvider>
        <TooltipProvider>
          <Sonner position="top-right" richColors />
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<LoginPage />} />

              <Route element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }>
                <Route path="/" element={<Index />} />

                <Route path="/module1" element={<ProtectedRoute requiredModule="module1"><Module1Page /></ProtectedRoute>} />
                <Route path="/module1/listing" element={<ProtectedRoute requiredModule="module1"><Module1Listing /></ProtectedRoute>} />

                <Route path="/module2" element={<ProtectedRoute requiredModule="module2"><Module2Page /></ProtectedRoute>} />
                <Route path="/module2/listing" element={<ProtectedRoute requiredModule="module2"><Module2Listing /></ProtectedRoute>} />

                <Route path="/module3" element={<ProtectedRoute requiredModule="module3"><Module3Page /></ProtectedRoute>} />
                <Route path="/module3/listing" element={<ProtectedRoute requiredModule="module3"><Module3Listing /></ProtectedRoute>} />

                <Route path="/settings" element={<ProtectedRoute requiredModule="settings"><Settings /></ProtectedRoute>} />

                <Route path="/users" element={<ProtectedRoute requiredModule="users"><UsersPage /></ProtectedRoute>} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;