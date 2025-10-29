import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { apiRequest } from "@/lib/queryClient";
import type { Chamado } from "@shared/schema";
import { PRIORIDADE_LABELS } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Clock, Inbox, Activity, AlertCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { QRCodeDisplay } from "@/components/qr-code-display";

export default function Admin() {
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  const { data: chamados = [], isLoading } = useQuery<Chamado[]>({
    queryKey: ["/api/chamados"],
    refetchInterval: 10000,
  });

  useEffect(() => {
    setLastUpdate(new Date());
  }, [chamados]);

  const resolverChamado = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("PATCH", `/api/chamados/${id}/resolver`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/chamados"] });
    },
  });

  const [currentTime, setCurrentTime] = useState("agora mesmo");

  useEffect(() => {
    const getTimeSinceUpdate = () => {
      const seconds = Math.floor((new Date().getTime() - lastUpdate.getTime()) / 1000);
      if (seconds < 10) return "agora mesmo";
      return `há ${seconds}s`;
    };

    const timer = setInterval(() => {
      setCurrentTime(getTimeSinceUpdate());
    }, 1000);
    return () => clearInterval(timer);
  }, [lastUpdate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
          <p className="mt-4 text-sm text-muted-foreground">Carregando chamados...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-md bg-primary flex items-center justify-center">
                <Activity className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">
                  Painel Administrativo
                </h1>
                <p className="text-sm text-muted-foreground">
                  Gerenciamento de Chamados TI
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
              <span>Atualizado {currentTime}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">
              Chamados
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Total de {chamados.length} {chamados.length === 1 ? 'chamado' : 'chamados'}
            </p>
          </div>
        </div>

        {chamados.length === 0 ? (
          <Card className="p-16">
            <div className="text-center">
              <Inbox className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                Nenhum chamado registrado
              </h3>
              <p className="text-sm text-muted-foreground">
                Quando novos chamados forem abertos, eles aparecerão aqui
              </p>
            </div>
          </Card>
        ) : (
          <>
            <div className="hidden md:block">
              <Card className="shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr>
                        <th className="text-left py-4 px-6 text-sm font-semibold text-foreground w-24">
                          Nº
                        </th>
                        <th className="text-left py-4 px-6 text-sm font-semibold text-foreground min-w-40">
                          Colaborador
                        </th>
                        <th className="text-left py-4 px-6 text-sm font-semibold text-foreground w-40">
                          Setor
                        </th>
                        <th className="text-left py-4 px-6 text-sm font-semibold text-foreground w-36">
                          Tipo
                        </th>
                        <th className="text-left py-4 px-6 text-sm font-semibold text-foreground w-32">
                          Prioridade
                        </th>
                        <th className="text-left py-4 px-6 text-sm font-semibold text-foreground w-44">
                          Data/Hora
                        </th>
                        <th className="text-left py-4 px-6 text-sm font-semibold text-foreground w-32">
                          Status
                        </th>
                        <th className="text-right py-4 px-6 text-sm font-semibold text-foreground w-40">
                          Ações
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {chamados.map((chamado) => (
                        <tr
                          key={chamado.id}
                          className="hover-elevate"
                          data-testid={`row-chamado-${chamado.id}`}
                        >
                          <td className="py-4 px-6 text-center">
                            <span className="text-sm font-medium text-muted-foreground" data-testid={`text-id-${chamado.id}`}>
                              #{chamado.id.slice(0, 6)}
                            </span>
                          </td>
                          <td className="py-4 px-6">
                            <span className="text-sm text-foreground" data-testid={`text-nome-${chamado.id}`}>
                              {chamado.nomeColaborador}
                            </span>
                          </td>
                          <td className="py-4 px-6">
                            <span className="text-sm text-foreground" data-testid={`text-setor-${chamado.id}`}>
                              {chamado.setor}
                            </span>
                          </td>
                          <td className="py-4 px-6">
                            <span className="text-sm text-foreground" data-testid={`text-tipo-${chamado.id}`}>
                              {chamado.tipoproblema}
                            </span>
                          </td>
                          <td className="py-4 px-6">
                            <Badge
                              variant={
                                chamado.prioridade === "urgente" || chamado.prioridade === "alta"
                                  ? "destructive"
                                  : chamado.prioridade === "media"
                                  ? "secondary"
                                  : "default"
                              }
                              className="rounded-full"
                              data-testid={`badge-prioridade-${chamado.id}`}
                            >
                              {chamado.prioridade === "urgente" && <AlertCircle className="w-3 h-3 mr-1" />}
                              {PRIORIDADE_LABELS[chamado.prioridade]}
                            </Badge>
                          </td>
                          <td className="py-4 px-6">
                            <span className="text-xs text-muted-foreground" data-testid={`text-data-${chamado.id}`}>
                              {format(new Date(chamado.dataHora), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                            </span>
                          </td>
                          <td className="py-4 px-6">
                            <Badge
                              variant={chamado.status === "resolvido" ? "secondary" : "default"}
                              className="rounded-full"
                              data-testid={`badge-status-${chamado.id}`}
                            >
                              <span className="h-2 w-2 rounded-full bg-current mr-1.5"></span>
                              {chamado.status === "resolvido" ? "Resolvido" : "Aberto"}
                            </Badge>
                          </td>
                          <td className="py-4 px-6 text-right">
                            <Button
                              size="sm"
                              variant={chamado.status === "resolvido" ? "secondary" : "default"}
                              disabled={chamado.status === "resolvido" || resolverChamado.isPending}
                              onClick={() => resolverChamado.mutate(chamado.id)}
                              data-testid={`button-resolver-${chamado.id}`}
                            >
                              <Check className="w-4 h-4 mr-1.5" />
                              {chamado.status === "resolvido" ? "Resolvido" : "Resolver"}
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>

            <div className="md:hidden space-y-4">
              {chamados.map((chamado) => (
                <Card key={chamado.id} className="p-4" data-testid={`card-chamado-${chamado.id}`}>
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs font-medium text-muted-foreground mb-1">
                          Chamado #{chamado.id.slice(0, 6)}
                        </p>
                        <p className="text-base font-medium text-foreground">
                          {chamado.nomeColaborador}
                        </p>
                      </div>
                      <Badge
                        variant={chamado.status === "resolvido" ? "secondary" : "default"}
                        className="rounded-full"
                      >
                        <span className="h-2 w-2 rounded-full bg-current mr-1.5"></span>
                        {chamado.status === "resolvido" ? "Resolvido" : "Aberto"}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Setor</p>
                        <p className="text-foreground">{chamado.setor}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Tipo</p>
                        <p className="text-foreground">{chamado.tipoproblema}</p>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Prioridade</p>
                      <Badge
                        variant={
                          chamado.prioridade === "urgente" || chamado.prioridade === "alta"
                            ? "destructive"
                            : chamado.prioridade === "media"
                            ? "secondary"
                            : "default"
                        }
                        className="rounded-full"
                      >
                        {chamado.prioridade === "urgente" && <AlertCircle className="w-3 h-3 mr-1" />}
                        {PRIORIDADE_LABELS[chamado.prioridade]}
                      </Badge>
                    </div>

                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Data/Hora</p>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {format(new Date(chamado.dataHora), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
                      </div>
                    </div>

                    <Button
                      size="sm"
                      variant={chamado.status === "resolvido" ? "secondary" : "default"}
                      disabled={chamado.status === "resolvido" || resolverChamado.isPending}
                      onClick={() => resolverChamado.mutate(chamado.id)}
                      className="w-full"
                    >
                      <Check className="w-4 h-4 mr-1.5" />
                      {chamado.status === "resolvido" ? "Resolvido" : "Resolver"}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}
      </main>

      <QRCodeDisplay />
    </div>
  );
}
