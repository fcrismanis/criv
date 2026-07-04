import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/**
 * Sem `action`, o form submete via GET pra própria URL atual (a que o
 * Proxy mascarou) — anexa `?token=...` e deixa o Proxy validar de novo.
 */
export function InternalAccessGate() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Acesso interno</CardTitle>
          <p className="text-sm text-muted-foreground">
            Esta área é restrita à equipe CRIV. Informe o token de acesso.
          </p>
        </CardHeader>
        <CardContent>
          <form method="get" className="flex flex-col gap-3">
            <input
              type="password"
              name="token"
              placeholder="Token de acesso"
              autoFocus
              required
              className="rounded-md border border-border bg-secondary/30 px-3 py-2 text-sm text-foreground outline-none focus:border-foreground/40"
            />
            <button
              type="submit"
              className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Entrar
            </button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
