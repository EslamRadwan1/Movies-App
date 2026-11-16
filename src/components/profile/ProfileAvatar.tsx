import { UserRound } from "lucide-react";
type AvatarProps = {
  onClick?: () => void;
};

function ProfileAvatar({ onClick }: AvatarProps) {
  return (
    <div
      className="flex items-center justify-center size-10 rounded-full bg-charcoal-muted text-surface cursor-pointer"
      title="Profile"
      onClick={onClick}
    >
      <UserRound aria-hidden="true" />
    </div>
  );
}

export default ProfileAvatar;
