import { auth } from "@/auth";
import SignIn from "@/components/sign-in";
import { SignOut } from "@/components/sign-out";
import UserAvatar from "@/components/user-avatar";
import Image from "next/image";

export default async function Home() {
  const session = await auth();
  console.log(session);

  return (
    <div>
      {!session?.user && <SignIn />}
      {session?.user && <p>{session.user.email}</p>}
      {session?.user && <SignOut />}
      <UserAvatar />
    </div>
  );
}
