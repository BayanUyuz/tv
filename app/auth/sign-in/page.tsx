import { signInAction } from "./actions";
import { SignInForm } from "./SignInForm";

export default function SignInPage() {
  return <SignInForm action={signInAction} />;
}
