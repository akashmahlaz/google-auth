import SignIn from "@/components/sign-in";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <>
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-400">
      <h1>heello</h1>
      <SignIn/>
    </div>
    </>
  );
}
