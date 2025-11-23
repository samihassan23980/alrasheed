"use client"

import { LogOut } from "lucide-react";
import toast from "react-hot-toast";

export default function LogoutButton () {
    return(
        <button
        onClick={async () => {
            try {
            await toast.promise(signOut(auth), {
                error: (e) => e?.message,
                loading: "Logging out...",
                success: "Logged out successfully",
            });
            } catch (error) {
            toast.error(error?.message);
            }
        }}
        className="            className="h-8 w-8 flex justify-center items-center rounded-full hover:bg-gray-50"
"
        >
        <LogOut className="h-5 w-5" /> Logout
        </button>
        
    )
}