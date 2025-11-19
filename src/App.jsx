import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useEffect, Suspense, lazy } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAdminProfileThunk } from "./features/adminProfileSlice";

import Body from "./Body";
import Home from "./components/Home";
import AdminAuthPage from "./components/Login/Login";

// 👉 Lazy load only these 4 components
const Participants = lazy(() =>
  import("./components/participants/Participants")
);
const AdminSchedule = lazy(() => import("./components/Schedule/AdminSchedule"));
const AdminRegisterUser = lazy(() =>
  import("./components/AdminRegisterUser/AdminRegisterUser")
);
const CreateAdmin = lazy(() => import("./components/CreateAdmin"));
function App() {
  const dispatch = useDispatch();
  const { error, loading } = useSelector((state) => state.adminProfile);

  useEffect(() => {
    dispatch(getAdminProfileThunk());
  }, [dispatch]);

  if (loading)
    return (
      <div className='fixed inset-0 flex items-center justify-center bg-black z-50'>
        <div className='flex flex-col items-center'>
          <div className='w-16 h-16 border-4 border-gray-700 border-t-white rounded-full animate-spin'></div>
          <p className='text-white mt-4 text-lg tracking-wide animate-pulse'>
            Loading...
          </p>
        </div>
      </div>
    );

  return (
    <Router>
      <Routes>
        <Route path='/register' element={<AdminAuthPage />} />
        <Route
          path='/'
          element={error ? <Navigate to='/register' replace /> : <Body />}
        >
          <Route index element={<Home />} />

          <Route
            path='participants'
            element={
              <Suspense
                fallback={
                  <div className='fixed inset-0 flex items-center justify-center bg-black z-50'>
                    <div className='flex flex-col items-center'>
                      <div className='w-16 h-16 border-4 border-gray-700 border-t-white rounded-full animate-spin'></div>
                      <p className='text-white mt-4 text-lg tracking-wide animate-pulse'>
                        Loading.....
                      </p>
                    </div>
                  </div>
                }
              >
                <Participants />
              </Suspense>
            }
          />

          <Route
            path='schedule'
            element={
              <Suspense
                fallback={
                  <div className='fixed inset-0 flex items-center justify-center bg-black z-50'>
                    <div className='flex flex-col items-center'>
                      <div className='w-16 h-16 border-4 border-gray-700 border-t-white rounded-full animate-spin'></div>
                      <p className='text-white mt-4 text-lg tracking-wide animate-pulse'>
                        Loading...
                      </p>
                    </div>
                  </div>
                }
              >
                <AdminSchedule />
              </Suspense>
            }
          />

          <Route
            path='register/user'
            element={
              <Suspense
                fallback={
                  <div className='fixed inset-0 flex items-center justify-center bg-black z-50'>
                    <div className='flex flex-col items-center'>
                      <div className='w-16 h-16 border-4 border-gray-700 border-t-white rounded-full animate-spin'></div>
                      <p className='text-white mt-4 text-lg tracking-wide animate-pulse'>
                        Loading...
                      </p>
                    </div>
                  </div>
                }
              >
                <AdminRegisterUser />
              </Suspense>
            }
          />

          <Route
            path='create/admin'
            element={
              <Suspense
                fallback={
                  <div className='fixed inset-0 flex items-center justify-center bg-black z-50'>
                    <div className='flex flex-col items-center'>
                      <div className='w-16 h-16 border-4 border-gray-700 border-t-white rounded-full animate-spin'></div>
                      <p className='text-white mt-4 text-lg tracking-wide animate-pulse'>
                        Loading...
                      </p>
                    </div>
                  </div>
                }
              >
                <CreateAdmin />
              </Suspense>
            }
          />
        </Route>

        {/* Fallback */}
        <Route path='*' element={<Navigate to='/' replace />} />
      </Routes>
    </Router>
  );
}

export default App;
