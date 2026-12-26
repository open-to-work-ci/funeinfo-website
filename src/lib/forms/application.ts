import { checkApplication } from "@/lib/application-check";
import { APPLICATION_MESSAGES as M, type ApplicationField, type ApplicationState } from "@/lib/application-types";
import { postToSiteApi } from "@/lib/site-api-post";

/** Un CV de plusieurs mégaoctets peut être long à envoyer sur un réseau mobile lent. */
const UPLOAD_TIMEOUT_MS = 120_000;

/** Noms de champs de l'API → noms du formulaire. */
const FIELDS: Record<string, ApplicationField> = {
  nom: "name",
  email: "email",
  telephone: "phone",
  message: "message",
  cv: "cv",
  consentement: "consent",
};

const failure = (message: string, extra: Partial<ApplicationState> = {}): ApplicationState => ({
  status: "error",
  message,
  errors: {},
  ...extra,
});

async function refusedFields(res: Response): Promise<ApplicationState["errors"]> {
  const body = (await res.json().catch(() => null)) as { fieldErrors?: { field?: string }[] } | null;
  const errors: ApplicationState["errors"] = {};
  for (const { field } of body?.fieldErrors ?? []) {
    const name = field ? FIELDS[field] : undefined;
    if (name) errors[name] = name === "cv" ? M.cvRefused : M[name];
  }
  return errors;
}

export async function sendApplication(
  _prev: ApplicationState,
  formData: FormData,
): Promise<ApplicationState> {
  const errors = checkApplication(formData);
  if (Object.keys(errors).length > 0) return failure("", { errors });

  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const body = new FormData();
  body.set("nom", get("name"));
  body.set("email", get("email"));
  body.set("telephone", get("phone"));
  if (get("message")) body.set("message", get("message"));
  if (get("offer")) body.set("offreSlug", get("offer"));
  body.set("consentement", "true");
  body.set("website", get("website"));
  body.set("cv", formData.get("cv") as File);

  const res = await postToSiteApi("/candidatures", body, { timeoutMs: UPLOAD_TIMEOUT_MS });
  // Seul un 201 vaut réception : jamais de faux succès.
  if (res?.status === 201) return { status: "success", message: M.success, errors: {} };
  if (res?.status === 409) return failure(M.closed, { closed: true });
  if (res?.status === 413) return failure("", { errors: { cv: M.cvSize } });
  if (res?.status === 429) return failure(M.rateLimited);
  if (res?.status === 422) return failure(M.invalid, { errors: await refusedFields(res) });
  return failure(M.unavailable);
}
