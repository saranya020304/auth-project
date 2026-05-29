import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className='min-h-screen bg-gray-100'>

            {/* Navbar */}
            <nav className='bg-white shadow px-6 py-4 flex justify-between items-center'>
                <h1 className='text-xl font-bold text-blue-600'>MyApp</h1>
                <button
                    onClick={handleLogout}
                    className='bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition text-sm'
                >
                    Logout
                </button>
            </nav>

            {/* Content */}
            <div className='flex items-center justify-center mt-20'>
                <div className='bg-white p-8 rounded-lg shadow-md w-full max-w-md text-center'>

                    {/* Welcome */}
                    <div className='text-5xl mb-4'>👋</div>
                    <h2 className='text-2xl font-bold text-gray-800 mb-2'>
                        Welcome, {user?.name}!
                    </h2>
                    <p className='text-gray-500 mb-6'>{user?.email}</p>

                    {/* Info Cards */}
                    <div className='grid grid-cols-2 gap-4 mt-4'>
                        <div className='bg-blue-50 p-4 rounded-lg'>
                            <p className='text-sm text-gray-500'>Status</p>
                            <p className='font-semibold text-blue-600'>Active ✅</p>
                        </div>
                        <div className='bg-green-50 p-4 rounded-lg'>
                            <p className='text-sm text-gray-500'>Role</p>
                            <p className='font-semibold text-green-600'>User 👤</p>
                        </div>
                    </div>

                    {/* Logout Button */}
                    <button
                        onClick={handleLogout}
                        className='mt-6 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition font-semibold'
                    >
                        Logout
                    </button>

                </div>
            </div>

        </div>
    );
};

export default Dashboard;