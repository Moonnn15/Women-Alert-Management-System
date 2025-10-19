import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";

export default function SOSForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "",
    message: "",
    latitude: null as number | null,
    longitude: null as number | null,
  });
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sendAlert = useMutation(api.alerts.sendAlert);

  const detectLocation = () => {
    setIsDetectingLocation(true);
    
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by this browser");
      setIsDetectingLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setFormData(prev => ({
          ...prev,
          latitude,
          longitude,
          location: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`,
        }));
        toast.success("Location detected successfully!");
        setIsDetectingLocation(false);
      },
      (error) => {
        console.error("Error getting location:", error);
        toast.error("Failed to detect location. Please enter manually.");
        setIsDetectingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.location) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    
    try {
      await sendAlert({
        name: formData.name,
        phone: formData.phone,
        location: formData.location,
        message: formData.message,
        latitude: formData.latitude ?? undefined,
        longitude: formData.longitude ?? undefined,
      });
      
      toast.success("🚨 Alert Sent Successfully! Help is on the way!");
      
      // Reset form
      setFormData({
        name: "",
        phone: "",
        location: "",
        message: "",
        latitude: null,
        longitude: null,
      });
    } catch (error) {
      console.error("Error sending alert:", error);
      toast.error("Failed to send alert. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Emergency SOS Alert
          </h2>
          <p className="text-gray-600">
            Fill in your details and send an immediate alert to emergency services
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-600 focus:border-rose-600 outline-none transition-colors"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number *
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-600 focus:border-rose-600 outline-none transition-colors"
              placeholder="Enter your phone number"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location *
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-600 focus:border-rose-600 outline-none transition-colors"
                placeholder="Enter your current location"
                required
              />
              <button
                type="button"
                onClick={detectLocation}
                disabled={isDetectingLocation}
                className="px-6 py-3 bg-rose-700 text-white rounded-lg hover:bg-rose-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {isDetectingLocation ? "📍 Detecting..." : "📍 Detect"}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Additional Message (Optional)
            </label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-600 focus:border-rose-600 outline-none transition-colors resize-none"
              placeholder="Describe your situation (optional)"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-lg transition-colors text-xl shadow-lg"
          >
            {isSubmitting ? "🚨 Sending Alert..." : "🚨 SEND SOS ALERT"}
          </button>
        </form>

        <div className="mt-8 p-4 bg-rose-50 rounded-lg border border-rose-200">
          <h3 className="font-semibold text-rose-800 mb-2">Important:</h3>
          <ul className="text-sm text-rose-700 space-y-1">
            <li>• This will send an immediate alert to emergency services</li>
            <li>• Your location will be shared with responders</li>
            <li>• Keep your phone accessible for contact</li>
            <li>• If in immediate danger, call 100 (Police) directly</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
