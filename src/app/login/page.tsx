// "use client"

// import { signIn, signOut, useSession } from "next-auth/react"

// export default function AuthButton() {
//   const { data: session } = useSession()

//   if (session?.user) {
//     return (
//       <div>
//         <p>Halo, {session.user.name}</p>
//         <button onClick={() => signOut()}>Logout</button>
//       </div>
//     )
//   }

//   return (
//     <div className="space-y-2">
//       <button onClick={() => signIn("google")}>Login with Google</button>
//       <button onClick={() => signIn("github")}>Login with GitHub</button>
//       <button onClick={() => signIn("discord")}>Login with Discord</button>
//       <button onClick={() => signIn("facebook")}>Login with Facebook</button>
//     </div>
//   )
// }


"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import { FaGoogle, FaGithub, FaDiscord, FaFacebook, FaSignOutAlt } from "react-icons/fa";

export default function AuthButton() {
  const { data: session } = useSession();

  if (session?.user) {
    return (
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          {session.user.image && (
            <img 
              src={session.user.image} 
              alt="User Avatar"
              className="w-10 h-10 rounded-full border-2 border-amber-400"
            />
          )}
          <p className="text-gray-200 font-medium">Halo, {session.user.name}</p>
        </div>
        <button
          onClick={() => signOut()}
          className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors duration-300"
        >
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </div>
    );
  }

  const providers = [
    { name: "Google", icon: FaGoogle, color: "bg-red-600 hover:bg-red-700" },
    { name: "GitHub", icon: FaGithub, color: "bg-gray-800 hover:bg-gray-900" },
    { name: "Discord", icon: FaDiscord, color: "bg-indigo-600 hover:bg-indigo-700" },
    { name: "Facebook", icon: FaFacebook, color: "bg-blue-600 hover:bg-blue-700" },
  ];

  return (
    <div className="space-y-4 max-w-md mx-auto p-18">
      <h3 className="text-xl font-bold text-center text-gray-200 mb-6">Login dengan</h3>
      
      {providers.map((provider) => (
        <button
          key={provider.name}
          onClick={() => signIn(provider.name.toLowerCase())}
          className={`w-full flex items-center justify-center gap-3 text-white px-6 py-3 rounded-lg transition-colors duration-300 ${provider.color}`}
        >
          <provider.icon className="text-xl" />
          <span>Continue with {provider.name}</span>
        </button>
      ))}
    </div>
  );
}