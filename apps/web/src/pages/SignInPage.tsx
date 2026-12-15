import { Banner, Button, Divider, Page, PageTitle, TextButton, TextField } from "@terramath/ui";
import { Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Navigate, useNavigate, useSearchParams } from "react-router";
import { sendCode, signInWithCode, signInWithGoogle as startGoogleSignIn } from "../auth/client.ts";
import { returnPath } from "../auth/returnPath.ts";
import { useCurrentUser } from "../auth/useCurrentUser.ts";
import styles from "./SignInPage.module.css";

type Step = { kind: "email" } | { kind: "code"; email: string };

/** Passwordless sign-in: one-time code by email, or Google. */
export function SignInPage() {
  const { current } = useCurrentUser();
  const navigate = useNavigate();
  // `/connexion?inscription`: the "Créer un compte" buttons. Same page (an email code creates
  // the account if needed), only the title changes.
  const [params] = useSearchParams();
  const signUp = params.has("inscription");
  // The page that sent the visitor here (`?retour=`), home otherwise.
  const back = returnPath(params);
  const [step, setStep] = useState<Step>({ kind: "email" });
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // After too many wrong codes, the only way forward is a new code.
  const [locked, setLocked] = useState(false);

  if (current.kind === "signedIn") return <Navigate to={back} replace />;

  async function requestCode(address: string) {
    setPending(true);
    setError(null);
    const { error } = await sendCode(address);
    setPending(false);
    if (error) return setError(error.message ?? "Envoi du code impossible.");
    setCode("");
    setLocked(false);
    setStep({ kind: "code", email: address });
  }

  async function submitEmail(e: FormEvent) {
    e.preventDefault();
    await requestCode(email.trim());
  }

  async function submitCode(e: FormEvent) {
    e.preventDefault();
    if (step.kind !== "code") return;
    if (locked) return requestCode(step.email);
    setPending(true);
    setError(null);
    const { error } = await signInWithCode(step.email, code.trim());
    setPending(false);
    if (error) {
      if (error.code === "TOO_MANY_ATTEMPTS") {
        setLocked(true);
        return setError("Trop d’essais : demande un nouveau code.");
      }
      return setError("Code invalide ou expiré.");
    }
    navigate(back, { replace: true });
  }

  async function signInWithGoogle() {
    setError(null);
    const { error } = await startGoogleSignIn(back);
    if (error) setError(error.message ?? "Connexion Google impossible.");
  }

  if (step.kind === "code") {
    return (
      <Page width="narrow">
        <PageTitle>Vérifie tes emails</PageTitle>
        <p className={styles.lede}>
          On a envoyé un code à <strong className={styles.email}>{step.email}</strong>.
        </p>
        <form onSubmit={(e) => void submitCode(e)} className={styles.form}>
          {!locked && (
            <TextField
              label="Code reçu par email"
              inputMode="numeric"
              autoComplete="one-time-code"
              mono
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              error={error ?? undefined}
              className={styles.code}
            />
          )}
          {locked && error && <Banner variant="critical">{error}</Banner>}
          <Button type="submit" variant="primary" block loading={pending}>
            {locked ? "Demander un nouveau code" : "Valider"}
          </Button>
          {!locked && (
            <Button block disabled={pending} onClick={() => void requestCode(step.email)}>
              Renvoyer un code
            </Button>
          )}
        </form>
        <TextButton tone="muted" className={styles.back} onClick={() => setStep({ kind: "email" })}>
          Changer d’adresse
        </TextButton>
      </Page>
    );
  }

  return (
    <Page width="narrow">
      <PageTitle>{signUp ? "Créer un compte" : "Se connecter"}</PageTitle>
      <p className={styles.lede}>Pas de mot de passe : on t’envoie un code à usage unique par email.</p>
      {error && <Banner variant="critical">{error}</Banner>}
      <form onSubmit={(e) => void submitEmail(e)} className={styles.form}>
        <TextField
          label="Adresse email"
          type="email"
          autoComplete="email"
          placeholder="toi@exemple.fr"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Button
          type="submit"
          variant="primary"
          block
          loading={pending}
          leadingIcon={<Mail size={18} strokeWidth={1.75} aria-hidden="true" />}
        >
          Recevoir un code
        </Button>
      </form>
      <Divider>ou</Divider>
      <Button block onClick={() => void signInWithGoogle()}>
        Continuer avec Google
      </Button>
      <p className={styles.note}>
        {signUp ? "Déjà un compte ? Le même code te connecte." : "Pas encore de compte ? Le premier code crée ton compte."}
      </p>
    </Page>
  );
}
