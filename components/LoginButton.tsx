"use client";

import {signIn, signOut} from "next-auth/react";

type Props = {
    signedIn: boolean;
};

export default function LoginButton({ signedIn} : Props) {
    if (!signedIn) {
        return (
            <button
                onClick={() => signIn("github")}
                style={{
                    padding: "8px 16px",
                    borderRadius: "8px",
                    border: "none",
                    backgroundColor: "#24292e",
                    color: "white",
                    cursor: "pointer",
                }}
                >
                Sign in with GitHub
            </button>
        );
    }

    return (
        <button
            onClick={() => signOut()}
            style={{
                padding: "8px 16px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#e53e3e",
                color: "white",
                cursor: "pointer",
        }}
            >
            Sign out
        </button>
    );
}