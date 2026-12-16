import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { logout } from "../../services/auth.services";

export default function LogoutButton()
{
    const navigate = useNavigate();

    async function handleLogout()
    {
        try {
            await logout();
            toast.success("Logout realizado");
            navigate("/login", { replace: true });
        } catch {
            toast.error("Erro ao realizar logout");
        }
    }

    return (
        <button type="button" onClick={handleLogout}>
            Logout
        </button>
    );
}