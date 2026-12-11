import { ArrowLeftIcon, MailIcon } from "@primer/octicons-react";
import { Button, Flash, FormControl, Heading, Link, Text, TextInput } from "@primer/react";
import { useState, type FormEvent } from "react";
import { Navigate, useNavigate } from "react-router";
import { authClient, envoyerCode, seConnecterAvecCode } from "../auth/client.ts";
import styles from "./ConnexionPage.module.css";

type Etape = { kind: "email" } | { kind: "code"; email: string };

/** Connexion sans mot de passe : code à usage unique par email, ou Google. */
export function ConnexionPage() {
  const session = authClient.useSession();
  const navigate = useNavigate();
  const [etape, setEtape] = useState<Etape>({ kind: "email" });
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  if (session.data) return <Navigate to="/" replace />;

  async function demanderCode(e: FormEvent) {
    e.preventDefault();
    setEnCours(true);
    setErreur(null);
    const { error } = await envoyerCode(email.trim());
    setEnCours(false);
    if (error) return setErreur(error.message ?? "Envoi du code impossible.");
    setCode("");
    setEtape({ kind: "code", email: email.trim() });
  }

  async function validerCode(e: FormEvent) {
    e.preventDefault();
    if (etape.kind !== "code") return;
    setEnCours(true);
    setErreur(null);
    const { error } = await seConnecterAvecCode(etape.email, code.trim());
    setEnCours(false);
    if (error) {
      return setErreur(
        error.code === "TOO_MANY_ATTEMPTS" ? "Trop d'essais : demande un nouveau code." : "Code invalide ou expiré.",
      );
    }
    navigate("/", { replace: true });
  }

  async function google() {
    setErreur(null);
    const { error } = await authClient.signIn.social({ provider: "google", callbackURL: `${window.location.origin}/` });
    if (error) setErreur(error.message ?? "Connexion Google impossible.");
  }

  return (
    <div className={styles.carte}>
      <Heading as="h1" className={styles.titre}>
        Se connecter à lemmanade
      </Heading>

      {erreur && <Flash variant="danger">{erreur}</Flash>}

      {etape.kind === "email" ? (
        <>
          <form onSubmit={demanderCode} className={styles.formulaire}>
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
            <Button type="submit" variant="primary" block loading={enCours}>
              Recevoir un code
            </Button>
          </form>

          <div className={styles.separateur}>
            <span>ou</span>
          </div>

          <Button block onClick={google}>
            Continuer avec Google
          </Button>
        </>
      ) : (
        <form onSubmit={validerCode} className={styles.formulaire}>
          <Text as="p" className={styles.aide}>
            Un code a été envoyé à <strong>{etape.email}</strong>.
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
          <Button type="submit" variant="primary" block loading={enCours}>
            Se connecter
          </Button>
          <Link as="button" type="button" onClick={() => setEtape({ kind: "email" })} className={styles.retour}>
            <ArrowLeftIcon /> Changer d'adresse
          </Link>
        </form>
      )}
    </div>
  );
}
