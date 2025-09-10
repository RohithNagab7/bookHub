import { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import { Provider } from "react-redux";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import {store} from "./store/Store"; 
import { CircularProgress } from "@mui/material";
import "./App.css";
import "./index.css"

//pages -> lazy loading
const DashboardPage = lazy(() => import("./modules/dashboard/DashboardPage"));
const AddBookPage = lazy(() => import("./modules/addbookform/AddBookPage"));


function App() {

  const queryClient = new QueryClient();

  return (
    // <Provider store={store}>
    <QueryClientProvider client={queryClient}>
      <Router>
        <Suspense
          fallback={
            <div className="flex justify-center items-center h-screen">
              <CircularProgress />
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/addbook/:id?" element={<AddBookPage />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </Suspense>
      </Router>
    </QueryClientProvider>
    // </Provider>
  );
}

export default App;
