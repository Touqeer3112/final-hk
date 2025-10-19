// 'use client';

// import { useAuth } from '@/context/AuthContext';
// import { Button } from '@/components/ui/Button';
// import { Card } from '@/components/ui/Card';
// import { useRouter } from 'next/navigation';
// import { useEffect } from 'react';
// import { LogOut, User, FileText, Activity } from 'lucide-react';

// export default function DashboardPage() {
//   const { user, logout, isAuthenticated } = useAuth();
//   const router = useRouter();

//   useEffect(() => {
//     if (!isAuthenticated) {
//       router.push('/login');
//     }
//   }, [isAuthenticated, router]);

//   const handleLogout = () => {
//     logout();
//   };

//   if (!isAuthenticated) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
//           <p className="mt-4 text-primary">Loading...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 p-6">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="flex justify-between items-center mb-8">
//           <div>
//             <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
//             <p className="text-gray-600">Welcome back, {user?.name}!</p>
//           </div>
//           <Button onClick={handleLogout} variant="outline">
//             <LogOut className="w-4 h-4 mr-2" />
//             Logout
//           </Button>
//         </div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//           <Card className="p-6">
//             <div className="flex items-center">
//               <div className="p-3 bg-blue-100 rounded-lg">
//                 <FileText className="w-6 h-6 text-blue-600" />
//               </div>
//               <div className="ml-4">
//                 <p className="text-sm font-medium text-gray-600">Total Reports</p>
//                 <p className="text-2xl font-bold text-gray-900">0</p>
//               </div>
//             </div>
//           </Card>

//           <Card className="p-6">
//             <div className="flex items-center">
//               <div className="p-3 bg-green-100 rounded-lg">
//                 <Activity className="w-6 h-6 text-green-600" />
//               </div>
//               <div className="ml-4">
//                 <p className="text-sm font-medium text-gray-600">Vital Records</p>
//                 <p className="text-2xl font-bold text-gray-900">0</p>
//               </div>
//             </div>
//           </Card>

//           <Card className="p-6">
//             <div className="flex items-center">
//               <div className="p-3 bg-purple-100 rounded-lg">
//                 <User className="w-6 h-6 text-purple-600" />
//               </div>
//               <div className="ml-4">
//                 <p className="text-sm font-medium text-gray-600">Account</p>
//                 <p className="text-2xl font-bold text-gray-900">Active</p>
//               </div>
//             </div>
//           </Card>
//         </div>

//         {/* Quick Actions */}
//         <Card className="p-6">
//           <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//             <Button className="justify-start h-auto py-4">
//               <FileText className="w-5 h-5 mr-3" />
//               <div className="text-left">
//                 <div className="font-medium">Upload Report</div>
//                 <div className="text-sm text-gray-500">Add new medical report</div>
//               </div>
//             </Button>

//             <Button variant="outline" className="justify-start h-auto py-4">
//               <Activity className="w-5 h-5 mr-3" />
//               <div className="text-left">
//                 <div className="font-medium">Add Vitals</div>
//                 <div className="text-sm text-gray-500">Record health metrics</div>
//               </div>
//             </Button>

//             <Button variant="outline" className="justify-start h-auto py-4">
//               <User className="w-5 h-5 mr-3" />
//               <div className="text-left">
//                 <div className="font-medium">View Timeline</div>
//                 <div className="text-sm text-gray-500">Medical history</div>
//               </div>
//             </Button>

//             <Button variant="outline" className="justify-start h-auto py-4">
//               <FileText className="w-5 h-5 mr-3" />
//               <div className="text-left">
//                 <div className="font-medium">My Reports</div>
//                 <div className="text-sm text-gray-500">View all reports</div>
//               </div>
//             </Button>
//           </div>
//         </Card>

//         {/* User Info */}
//         <Card className="p-6 mt-6">
//           <h2 className="text-xl font-semibold mb-4">Account Information</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="text-sm font-medium text-gray-600">Name</label>
//               <p className="text-gray-900">{user?.name}</p>
//             </div>
//             <div>
//               <label className="text-sm font-medium text-gray-600">Email</label>
//               <p className="text-gray-900">{user?.email}</p>
//             </div>
//             <div>
//               <label className="text-sm font-medium text-gray-600">Phone</label>
//               <p className="text-gray-900">{user?.phone || 'Not provided'}</p>
//             </div>
//             <div>
//               <label className="text-sm font-medium text-gray-600">Language</label>
//               <p className="text-gray-900">{user?.languagePreference === 'en' ? 'English' : 'Urdu'}</p>
//             </div>
//           </div>
//         </Card>
//       </div>
//     </div>
//   );
// }


'use client';

import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { LogOut, User, FileText, Activity, Calendar, Download, Upload, Settings } from 'lucide-react';

export default function DashboardPage() {
  const { user, logout, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  const handleLogout = () => {
    logout();
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-blue-600 font-medium">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Enhanced Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100">
          <div className="mb-4 sm:mb-0">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Health Dashboard
            </h1>
            <p className="text-gray-600 mt-2 flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
              Welcome back, <span className="font-semibold text-gray-800 ml-1">{user?.name}!</span>
            </p>
          </div>
          <Button 
            onClick={handleLogout} 
            variant="outline" 
            className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>

        {/* Enhanced Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 bg-gradient-to-br from-white to-blue-50/50 border-0 shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-xl">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Reports</p>
                <p className="text-2xl font-bold text-gray-900">0</p>
                <p className="text-xs text-gray-500 mt-1">No reports yet</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-white to-green-50/50 border-0 shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-xl">
                <Activity className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Vital Records</p>
                <p className="text-2xl font-bold text-gray-900">0</p>
                <p className="text-xs text-gray-500 mt-1">Start tracking</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-white to-purple-50/50 border-0 shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-xl">
                <User className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Account Status</p>
                <p className="text-2xl font-bold text-gray-900">Active</p>
                <p className="text-xs text-green-600 mt-1 flex items-center">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1"></span>
                  Verified
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Enhanced Quick Actions */}
        <Card className="p-6 bg-white/80 backdrop-blur-sm border-0 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Quick Actions
            </h2>
            <Calendar className="w-5 h-5 text-gray-400" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button className="justify-start h-auto py-4 px-4 bg-blue-600 hover:bg-blue-700 text-white border-0 shadow-sm transition-all duration-300">
              <Upload className="w-5 h-5 mr-3" />
              <div className="text-left">
                <div className="font-medium">Upload Report</div>
                <div className="text-sm text-blue-100">Add new medical report</div>
              </div>
            </Button>

            <Button variant="outline" className="justify-start h-auto py-4 px-4 border-2 border-gray-200 hover:border-green-300 hover:bg-green-50 transition-all duration-300">
              <Activity className="w-5 h-5 mr-3 text-green-600" />
              <div className="text-left">
                <div className="font-medium text-gray-800">Add Vitals</div>
                <div className="text-sm text-gray-500">Record health metrics</div>
              </div>
            </Button>

            <Button variant="outline" className="justify-start h-auto py-4 px-4 border-2 border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all duration-300">
              <User className="w-5 h-5 mr-3 text-purple-600" />
              <div className="text-left">
                <div className="font-medium text-gray-800">View Timeline</div>
                <div className="text-sm text-gray-500">Medical history</div>
              </div>
            </Button>

            <Button variant="outline" className="justify-start h-auto py-4 px-4 border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-300">
              <Download className="w-5 h-5 mr-3 text-blue-600" />
              <div className="text-left">
                <div className="font-medium text-gray-800">My Reports</div>
                <div className="text-sm text-gray-500">View all reports</div>
              </div>
            </Button>
          </div>
        </Card>

        {/* Enhanced User Info */}
        <Card className="p-6 mt-6 bg-white/80 backdrop-blur-sm border-0 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Account Information
            </h2>
            <Settings className="w-5 h-5 text-gray-400" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <label className="text-sm font-medium text-gray-600 block mb-1">Full Name</label>
                <p className="text-gray-900 font-medium">{user?.name}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <label className="text-sm font-medium text-gray-600 block mb-1">Email Address</label>
                <p className="text-gray-900 font-medium">{user?.email}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <label className="text-sm font-medium text-gray-600 block mb-1">Phone Number</label>
                <p className="text-gray-900 font-medium">{user?.phone || 'Not provided'}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <label className="text-sm font-medium text-gray-600 block mb-1">Language Preference</label>
                <p className="text-gray-900 font-medium">
                  {user?.languagePreference === 'en' ? 'English' : 'Urdu'}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Welcome Footer */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            Ready to take control of your health journey? Start by uploading your first report!
          </p>
        </div>
      </div>
    </div>
  );
}