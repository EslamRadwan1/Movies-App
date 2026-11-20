import ProfileAvatar from "./ProfileAvatar";
import ThemeToggle from "../ui/ThemeToggle";
import { useState } from "react";
import { Info } from "lucide-react";

export default function ProfilePopup() {
  const [isClicked, setIsClicked] = useState(false);
  const handleClicked = () => setIsClicked(true);
  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <ProfileAvatar />

          <div>
            {/* Name */}
            <h2 className="font-semibold">Guest Account</h2>
            {/* UserName */}
            <p className="block text-muted-foreground text-xs">@guest216548</p>
          </div>
        </div>

        {/* Toggle Theme */}
        <div className="size-15 flex items-center justify-center text-muted-foreground cursor-pointer transition-all duration-300 hover:text-accent">
          <ThemeToggle />
        </div>
      </div>

      {/* Sign in/out */}
      <button
        className="mt-3 font-bold bg-primary-container w-full p-2 rounded-sm cursor-pointer transition-all duration-300 hover:bg-primary hover:text-white"
        onClick={handleClicked}
      >
        Sign In
      </button>

      {/* Warning Message */}
      {isClicked && (
        <div className="flex items-center gap-1 text-xs text-error mt-2">
          <Info size={16} aria-hidden="true" />
          <p className="mt-0.5">This feature is not available yet.</p>
        </div>
      )}
    </div>
  );
}
