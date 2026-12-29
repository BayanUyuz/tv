import { signUpAction } from "./actions";
import { SignUpForm } from "./SignUpForm";

export default function SignUpPage() {
  return <SignUpForm action={signUpAction} />;
}
