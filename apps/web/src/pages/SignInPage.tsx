import { ArrowLeftIcon, MailIcon } from "@primer/octicons-react";
import { Button, Flash, FormControl, Heading, Link, Text, TextInput } from "@primer/react";
import { useState, type FormEvent } from "react";
import { Navigate, useLocation, useNavigate } from "react-router";
import { authClient, sendCode, signInWithCode } from "../auth/client.ts";
import styles from "./SignInPage.module.css";

/**
 * Router state of a link to /connexion: `{ signUp: true }` when it was a "Créer un compte"
 * button. The page is the same (an email code creates the account if needed), only its title changes.
 */
export type SignInState = { signUp?: boolean } | null;

type Step = { kind: "email" } | { kind: "code"; email: string };

/** Passwordless sign-in: one-time code by email, or Google. */
export function SignInPage() {
  const session = authClient.useSession();
  const navigate = useNavigate();
  const signUp = (useLocation().state as SignInState)?.signUp === true;
  const [step, setStep] = useState<Step>({ kind: "email" });
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (session.data) return <Navigate to="/" replace />;

  async function requestCode(e: FormEvent) {
    e.preventDefault();
    setPending(true);
    setError(null);
    const { error } = await sendCode(email.trim());
    setPending(false);
    if (error) return setError(error.message ?? "Envoi du code impossible.");
    setCode("");
    setStep({ kind: "code", email: email.trim() });
  }

  async function submitCode(e: FormEvent) {
    e.preventDefault();
    if (step.kind !== "code") return;
    setPending(true);
    setError(null);
    const { error } = await signInWithCode(step.email, code.trim());
    setPending(false);
    if (error) {
      return setError(
        error.code === "TOO_MANY_ATTEMPTS" ? "Trop d'essais : demande un nouveau code." : "Code invalide ou expiré.",
      );
    }
    navigate("/", { replace: true });
  }

  async function signInWithGoogle() {
    setError(null);
    const { error } = await authClient.signIn.social({ provider: "google", callbackURL: `${window.location.origin}/` });
    if (error) setError(error.message ?? "Connexion Google impossible.");
  }

  return (
    <div className={styles.card}>
      <Heading as="h1" className={styles.title}>
        {signUp ? "Créer un compte" : "Se connecter"}
      </Heading>

      {error && <Flash variant="danger">{error}</Flash>}

      {step.kind === "email" ? (
        <>
          <form onSubmit={requestCode} className={styles.form}>
            <FormControl required>
              <FormControl.Label>Adresse email</FormControl.Label>
              <TextInput
                type="email"
                autoComplete="email"
                block
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                leadingVisual={MailIcon}
              />
            </FormControl>
            <Button type="submit" variant="primary" block loading={pending}>
              Recevoir un code
            </Button>
          </form>

          <div className={styles.separator}>
            <span>ou</span>
          </div>

          <Button block onClick={signInWithGoogle}>
            Continuer avec Google
          </Button>
        </>
      ) : (
        <form onSubmit={submitCode} className={styles.form}>
          <Text as="p" className={styles.hint}>
            Un code a été envoyé à <strong>{step.email}</strong>.
          </Text>
          <FormControl required>
            <FormControl.Label>Code reçu par email</FormControl.Label>
            <TextInput
              inputMode="numeric"
              autoComplete="one-time-code"
              block
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className={styles.code}
            />
          </FormControl>
          <Button type="submit" variant="primary" block loading={pending}>
            Se connecter
          </Button>
          <Link as="button" type="button" onClick={() => setStep({ kind: "email" })} className={styles.back}>
            <ArrowLeftIcon /> Changer d'adresse
          </Link>
        </form>
      )}
    </div>
  );
}
