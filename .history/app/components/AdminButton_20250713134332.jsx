import { useAuth } from "@/contexts/AuthContext";
import { useAdmin } from "@/lib/firestore/admins/read";

export default function AdminButton() {
  const { user, isLoading } = useAuth();

  if (isLoading || !user) return null;

  const { data } = useAdmin({ email: user.email });

  if (!data) return null;

  return (
    <Link href={"/admin"}>
      <button className="text-xs font-semibold">Admin</button>
    </Link>
  );
}
