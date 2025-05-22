import { AuthenticateWithRedirectCallback } from "@clerk/nextjs";

export default function Page() {
  return (
    <>
      <div id="clerk-captcha" style={{ height: 0, width: 0 }} />
      <AuthenticateWithRedirectCallback />;
    </>
  ); 
  
}
