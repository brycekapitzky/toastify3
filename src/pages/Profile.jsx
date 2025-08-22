import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Settings, Bell, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Profile() {
  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Profile</h2>
          <p className="text-gray-600 mt-1">Manage your account settings and preferences</p>
        </div>

        {/* Profile Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-white shadow-sm border border-gray-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <User className="w-5 h-5 text-blue-600" />
                Account Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-center h-48">
              <div className="text-center text-gray-500">
                <Settings className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="font-medium">Account management coming soon</p>
                <p className="text-sm">Update your profile and preferences</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm border border-gray-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Bell className="w-5 h-5 text-green-600" />
                Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-center h-48">
              <div className="text-center text-gray-500">
                <Bell className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="font-medium">Notification settings coming soon</p>
                <p className="text-sm">Configure your alerts</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm border border-gray-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Shield className="w-5 h-5 text-purple-600" />
                Security
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-center h-48">
              <div className="text-center text-gray-500">
                <Shield className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="font-medium">Security settings coming soon</p>
                <p className="text-sm">Manage passwords and 2FA</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm border border-gray-200">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900">Usage & Billing</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-center h-48">
              <div className="text-center text-gray-500">
                <User className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="font-medium">Billing panel coming soon</p>
                <p className="text-sm">Manage your subscription</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}