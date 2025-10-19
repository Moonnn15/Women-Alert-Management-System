export default function Footer() {
  return (
    <footer className="bg-rose-800 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Emergency Contacts</h3>
            <div className="space-y-2">
              <p>🚨 Police: 100</p>
              <p>🚑 Ambulance: 108</p>
              <p>👩‍⚕️ Women Helpline: 1091</p>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Safety Tips</h3>
            <div className="space-y-2">
              <p>• Share your location with trusted contacts</p>
              <p>• Keep emergency numbers handy</p>
              <p>• Trust your instincts</p>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">About</h3>
            <p className="text-rose-100">
              Women Safety Alert System - Your safety is our priority. 
              Quick access to emergency services when you need them most.
            </p>
          </div>
        </div>
        
        <div className="border-t border-rose-700 mt-8 pt-8 text-center">
          <p>&copy; 2024 Women Safety Alert System. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
