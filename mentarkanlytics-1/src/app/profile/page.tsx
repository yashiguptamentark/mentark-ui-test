/**
 * Profile Page
 * 
 * Main profile page for JEE/NEET users.
 * Shows user profile, assessments, and quick actions.
 */

import ProfileClient from "./ProfileClient";

export const metadata = {
  title: "My Profile | Mentark Analytics",
  description: "View your profile, assessment history, and analytics.",
};

export default function ProfilePage() {
  return <ProfileClient />;
}
