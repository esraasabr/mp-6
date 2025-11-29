import LoginButton from "@/components/LoginButton";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function HomePage() {
    const session = await getServerSession(authOptions);
    const user = session?.user;

    return (
        <main
            style={{
                height: "100vh",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                justifyContent: "center",
                alignItems: "center",
                fontFamily: "system-ui, sans-serif",
                backgroundColor: "#e5f7e5", // soft green like your screenshot
            }}
        >
            <h1
                style={{
                    fontSize: "28px",
                    fontWeight: "700",
                    marginBottom: "10px",
                }}
            >
                OAuth Demo
            </h1>

            {/* If user is NOT signed in → show login box */}
            {!user && (
                <div
                    style={{
                        backgroundColor: "white",
                        padding: "24px 32px",
                        borderRadius: "16px",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        width: "360px",
                        textAlign: "center",
                    }}
                >
                    <LoginButton signedIn={false} />

                    <p
                        style={{
                            marginTop: "16px",
                            color: "#555",
                            fontSize: "15px",
                            lineHeight: "1.4",
                        }}
                    >
                        Please sign in with GitHub to see your basic profile information.
                    </p>
                </div>
            )}

            {/* If user IS signed in → show profile info box */}
            {user && (
                <div
                    style={{
                        marginTop: "16px",
                        padding: "16px 32px",
                        borderRadius: "12px",
                        border: "1px solid #ddd",
                        backgroundColor: "white",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "8px",
                    }}
                >
                    {user.image && (
                        <img
                            src={user.image}
                            alt="Profile"
                            style={{
                                width: "64px",
                                height: "64px",
                                borderRadius: "9999px",
                            }}
                        />
                    )}

                    <p>
                        <strong>Name:</strong> {user.name}
                    </p>
                    <p>
                        <strong>Email:</strong> {user.email}
                    </p>

                    {/* Reuse your LoginButton for sign-out */}
                    <LoginButton signedIn={true} />
                </div>
            )}
        </main>
    );
}
