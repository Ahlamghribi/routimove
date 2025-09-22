import React from 'react';
import { Search, Bell, Settings, Bus, FileText, BarChart3, LogOut } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex" style={{ fontFamily: 'Poppins, sans-serif' }}>
      
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      
      <div className="w-64 bg-white shadow-lg">
        <div className="p-6 border-b">
          <div className="flex items-center gap-2">
            <div className="w-64 h-16 rounded flex items-center justify-center overflow-hidden">
              <img 
                src="/image.png" 
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <span className="text-white font-bold text-sm" style={{ display: 'none' }}>R</span>
            </div>
          </div>
        </div>

        <nav className="mt-6">
          <div className="px-4">
            <div className="bg-gray-100 rounded-lg px-4 py-3 mb-2 flex items-center gap-3">
              <BarChart3 className="w-5 h-5 text-gray-600" />
              <span className="text-gray-800 font-medium">Dashboard</span>
            </div>
            
            <div className="px-4 py-3 mb-2 flex items-center gap-3 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
              <Bus className="w-5 h-5" />
              <span>Bus Position</span>
            </div>
            
            <div className="px-4 py-3 mb-2 flex items-center gap-3 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
              <FileText className="w-5 h-5" />
              <span>Reports</span>
            </div>
            
            <div className="px-4 py-3 mb-2 flex items-center gap-3 text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer">
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </div>
          </div>
        </nav>

        <div className="absolute bottom-0 w-64 p-4 border-t">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center overflow-hidden">
              <img 
                src="https://compagnieaerienne.fr/wp-content/uploads/2021/12/Air-Algerie-Logo.png" 
                alt="Air Algérie Logo" 
                className="w-full h-full object-contain bg-white rounded-full p-0.5"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <span className="text-white text-xs font-bold" style={{ display: 'none' }}>A</span>
            </div>
            <div>
              <div className="text-sm font-medium">Air Algérie</div>
              <div className="text-xs text-gray-500">Company</div>
            </div>
          </div>
          
          <div className="text-xs text-gray-500 mb-2">
            <div className="flex justify-between">
              <span>Status:</span>
              <span className="text-green-500 flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                Online
              </span>
            </div>
            <div className="flex justify-between mt-1">
              <span>Last Login:</span>
              <span>2 min ago</span>
            </div>
          </div>
          
          <button className="flex items-center gap-2 text-gray-600 hover:text-gray-800">
            <LogOut className="w-4 h-4" />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </div>
      <div className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-semibold text-gray-800">Dashboard</h1>
            <p className="text-gray-600">Smart Transport: Time and Budget Insights</p>
          </div>
          
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search"
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-4 gap-6">
          <div className="col-span-2 space-y-6">
            <div className="bg-white rounded-lg p-6 border border-red-200">
              <div className="flex items-center gap-2 mb-3">
                <Bell className="w-5 h-5 text-red-500" />
                <h3 className="font-semibold text-red-600">Alerts</h3>
              </div>
              <p className="text-gray-600 mb-4">Operational alerts - stay informed in real time</p>
              <button className="bg-red-500 text-white px-4 py-2 rounded text-sm">
                Verify
              </button>
            </div>

            <div className="bg-white rounded-lg p-6">
              <h3 className="font-semibold text-gray-800 mb-1">Average Time Evolution</h3>
              <p className="text-gray-500 text-sm mb-6">/ 7 Days</p>
              
              <div className="flex items-end justify-between h-48 gap-2 px-4">
                {[
                  { day: 'MON', height: '100%', gradient: 'from-purple-600 to-gray-900' },
                  { day: 'TUE', height: '70%', gradient: 'from-cyan-400 to-cyan-700' },
                  { day: 'WED', height: '55%', gradient: 'from-purple-600 to-gray-900' },
                  { day: 'THU', height: '75%', gradient: 'from-cyan-400 to-cyan-700' },
                  { day: 'FRI', height: '100%', gradient: 'from-purple-600 to-gray-900' },
                  { day: 'SAT', height: '45%', gradient: 'from-cyan-400 to-cyan-700' },
                  { day: 'SUN', height: '65%', gradient: 'from-purple-600 to-gray-900' }
                ].map((bar, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <div className="relative" style={{ height: '160px' }}>
                      <div 
                        className={`w-4 bg-gradient-to-b ${bar.gradient} rounded-t-sm absolute bottom-0`} 
                        style={{ height: bar.height }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-500 mt-3 font-medium transform rotate-45 origin-left">{bar.day}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-lg p-6">
              <h3 className="font-semibold text-gray-800 mb-6">Savings Achieved</h3>
              
              <div className="space-y-3">
                <div className="bg-slate-800 text-white rounded-full px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-white text-slate-800 rounded-full px-3 py-1 text-sm font-medium">
                      APR
                    </div>
                    <div>
                      <div className="font-semibold">Plan 15%</div>
                      <div className="text-sm opacity-80">Apr 1 - Apr 30, 2024</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">150000.00 da</div>
                  </div>
                </div>

                <div className="bg-slate-800 text-white rounded-full px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-white text-slate-800 rounded-full px-3 py-1 text-sm font-medium">
                      MAR
                    </div>
                    <div>
                      <div className="font-semibold">Plan 10%</div>
                      <div className="text-sm opacity-80">Mar 1 - Mar 30, 2024</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">100000.00 da</div>
                  </div>
                </div>

                <div className="bg-slate-800 text-white rounded-full px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-white text-slate-800 rounded-full px-3 py-1 text-sm font-medium">
                      FEB
                    </div>
                    <div>
                      <div className="font-semibold">Plan 12%</div>
                      <div className="text-sm opacity-80">Feb 1 - Feb 30, 2024</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">120000.00 da</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-2 space-y-6">
            <div className="flex gap-2 justify-end">
              <button className="bg-slate-700 text-white px-4 py-2 rounded text-sm font-medium">Yesterday</button>
              <button className="bg-blue-500 text-white px-4 py-2 rounded text-sm font-medium">Last Week</button>
              <button className="bg-slate-700 text-white px-4 py-2 rounded text-sm font-medium">Last Month</button>
              <button className="bg-slate-700 text-white px-4 py-2 rounded text-sm font-medium">This Year</button>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6">
                <div className="text-gray-600 text-sm mb-2 font-medium">TRACKED HOURS</div>
                <div className="text-gray-500 text-xs mb-4">Total</div>
                <div className="text-4xl font-light text-gray-800">26:50:32</div>
              </div>

              <div className="bg-white rounded-lg p-6">
                <div className="text-gray-600 text-sm mb-2 font-medium">SAVED HOURS</div>
                <div className="text-gray-500 text-xs mb-4">Total</div>
                <div className="text-4xl font-light text-gray-800">05:50:32</div>
              </div>

              <div className="bg-white rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-gray-800 font-medium">Punctuality:</div>
                    <div className="text-gray-500 text-sm">how many buses arrived on time</div>
                  </div>
                  <div className="text-2xl font-semibold text-blue-600">90%</div>
                </div>
                <div className="w-16 h-16 relative">
                  <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 64 64">
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      fill="none"
                      stroke="#e5e7eb"
                      strokeWidth="8"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="8"
                      strokeDasharray="175.93 175.93"
                      strokeDashoffset="17.59"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
              <div className="bg-white rounded-lg p-6">
                <div className="text-gray-800 font-medium mb-6">Operational Costs</div>
                
                <div className="flex items-end justify-between h-32 gap-1">
                  {[
                    { height: '100%', gradient: 'from-purple-600 to-gray-900', date: '10/05' },
                    { height: '55%', gradient: 'from-cyan-400 to-cyan-700', date: '11/05' },
                    { height: '75%', gradient: 'from-purple-600 to-gray-900', date: '12/05' },
                    { height: '40%', gradient: 'from-cyan-400 to-cyan-700', date: '13/05' },
                    { height: '100%', gradient: 'from-purple-600 to-gray-900', date: '14/05' },
                    { height: '60%', gradient: 'from-cyan-400 to-cyan-700', date: '15/05' },
                    { height: '70%', gradient: 'from-purple-600 to-gray-900', date: '16/05' },
                    { height: '80%', gradient: 'from-cyan-400 to-cyan-700', date: '17/05' }
                  ].map((bar, index) => (
                    <div key={index} className="flex flex-col items-center">
                      <div className="relative" style={{ height: '100px' }}>
                        <div 
                          className={`w-4 bg-gradient-to-b ${bar.gradient} rounded-t absolute bottom-0`} 
                          style={{ height: bar.height }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-between mt-3 text-xs text-gray-500">
                  {['10/05', '11/05', '12/05', '13/05', '14/05', '15/05', '16/05', '17/05'].map((date) => (
                    <span key={date} className="transform rotate-45 origin-center text-center">{date}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;