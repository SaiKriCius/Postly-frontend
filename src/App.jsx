import { Navigate, Route, Routes } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Toaster, toast } from 'react-hot-toast';
import { useEffect } from 'react';

import SignUpPage from './pages/auth/signup/SignUpPage';
import HomePage from './pages/home/HomePage';
import LoginPage from './pages/auth/login/LoginPage';
import NotificationPage from './pages/notification/NotificationPage';
import ProfilePage from './pages/profile/ProfilePage';

import Sidebar from './components/common/Sidebar';
import RightPanel from './components/common/RightPanel';
import LoadingSpinner from './components/common/LoadingSpinner';

function App() {
  useEffect(() => {
    let isBackendAwake = false;
    let toastId = null;

    // Trigger to wake up the backend on Render
    fetch('/api/auth/me')
      .then(() => {
        isBackendAwake = true;
        if (toastId) toast.dismiss(toastId);
      })
      .catch(() => {
        isBackendAwake = true;
        if (toastId) toast.dismiss(toastId);
      });
    
    // Show popup notification only if backend takes longer than 1.5 seconds to respond
    const timer = setTimeout(() => {
      if (!isBackendAwake) {
        toastId = toast('Backend will start in 1 min', {
          icon: '⏳',
          duration: 6000,
          style: {
            background: 'rgba(15, 23, 42, 0.9)',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
          }
        });
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const { data: authUser, isLoading } = useQuery({
    queryKey: ['authUser'],
    queryFn: async () => {
      try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();
        if (data.error) return null;
        if (!res.ok) {
          throw new Error(data.error || "Something went wrong");
        }
        return data;
      } catch (error) {
        throw new Error(error);
      }
    },
    retry: false,
  });

  if (isLoading) {
    return (
      <div className='h-screen flex justify-center items-center'>
        {/* Updated spinner color to match our new vibe */}
        <LoadingSpinner size='lg' className="text-blue-500" />
      </div>
    );
  }

  return (
    <>
      {/* NEW LAYOUT:
        - Wider max-width (1350px) for a more expansive feel.
        - p-4 to keep elements away from the very edge of the screen.
        - gap-6 so our columns float apart from each other.
      */}
      <div className='flex max-w-[1350px] mx-auto min-h-screen justify-center w-full gap-6 p-2 md:p-4'>
        
        {authUser && <Sidebar />}

        {/* The center feed gets a glass wrapper in the pages themselves, but we wrap the routes to control width */}
        <div className="flex-1 max-w-[600px] w-full">
          <Routes>
            <Route path='/' element={authUser ? <HomePage /> : <Navigate to="/login" />} />
            <Route path='/login' element={!authUser ? <LoginPage /> : <Navigate to="/" />} />
            <Route path='/signup' element={!authUser ? <SignUpPage /> : <Navigate to="/" />} />
            <Route path='/notifications' element={authUser ? <NotificationPage /> : <Navigate to="/login" />} />
            <Route path='/profile/:username' element={authUser ? <ProfilePage /> : <Navigate to="/login" />} />
          </Routes>
        </div>

        {authUser && <RightPanel />}

        <Toaster 
          position="bottom-center"
          toastOptions={{
            style: {
              background: 'rgba(15, 23, 42, 0.8)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#fff',
              borderRadius: '16px',
            },
          }}
        />
      </div>
    </>
  );
}

export default App;