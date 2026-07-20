import { redirect } from "next/navigation";

// L'assistant email est désormais présenté directement sur l'accueil (/).
// On conserve cette route (anciens liens, référencement) en la redirigeant.
export default function AssistantEmailPage() {
  redirect("/");
}
