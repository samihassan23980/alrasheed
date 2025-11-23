"use client"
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
                        router.push("/login"); // redirect after successful logout
                        } catch (error) {
                        toast.error(error?.message);
                        }
                    }}
                    className="flex gap-2 items-center px-3 py-2 hover:bg-indigo-50 rounded-xl w-full justify-center ease-soft-spring duration-400 transition-all"
                    >
                    <LogOut className="h-5 w-5" /> Logout
                    </button>
        
    )
}