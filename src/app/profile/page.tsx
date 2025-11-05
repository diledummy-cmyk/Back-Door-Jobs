import { ProfileForm } from '@/components/profile/profile-form';
import { userProfileData } from '@/lib/data';

export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
        <p className="text-muted-foreground">
          Build a comprehensive profile to attract top employers and power up the AI.
        </p>
      </div>

      <ProfileForm userProfile={userProfileData} />
    </div>
  );
}
