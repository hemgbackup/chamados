import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertChamadoSchema, SETORES, TIPOS_PROBLEMA, PRIORIDADES, PRIORIDADE_LABELS, type InsertChamado } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Plus, CheckCircle2, Activity } from "lucide-react";
import { useState } from "react";

export default function AbrirChamado() {
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const form = useForm<InsertChamado>({
    resolver: zodResolver(insertChamadoSchema),
    defaultValues: {
      nomeColaborador: "",
      setor: undefined,
      tipoproblema: undefined,
      descricao: "",
      prioridade: "media",
    },
  });

  const createChamado = useMutation({
    mutationFn: async (data: InsertChamado) => {
      const response = await apiRequest("POST", "/api/chamados", data);
      return response as any;
    },
    onSuccess: (data: any) => {
      setSuccessMessage(`Chamado #${data.id.slice(0, 8)} aberto com sucesso!`);
      form.reset();
      setTimeout(() => setSuccessMessage(null), 5000);
    },
  });

  const onSubmit = (data: InsertChamado) => {
    setSuccessMessage(null);
    createChamado.mutate(data);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-md bg-primary flex items-center justify-center">
                <Activity className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">
                  Hospital Estância Morro Grande
                </h1>
                <p className="text-sm text-muted-foreground">Sistema de Chamados TI</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Abrir Chamado de TI
          </h2>
          <p className="text-base text-muted-foreground">
            Preencha os campos abaixo para registrar seu chamado
          </p>
        </div>

        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Novo Chamado</CardTitle>
            <CardDescription>
              Informe os detalhes do problema para que possamos ajudá-lo
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="nomeColaborador"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">
                        Nome do Colaborador <span className="text-destructive">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Digite seu nome completo"
                          {...field}
                          className="h-12"
                          data-testid="input-nome"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="setor"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">
                        Setor <span className="text-destructive">*</span>
                      </FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger className="h-12" data-testid="select-setor">
                            <SelectValue placeholder="Selecione seu setor" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {SETORES.map((setor) => (
                            <SelectItem key={setor} value={setor} data-testid={`option-setor-${setor}`}>
                              {setor}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="tipoproblema"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">
                        Tipo de Problema <span className="text-destructive">*</span>
                      </FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger className="h-12" data-testid="select-tipo">
                            <SelectValue placeholder="Selecione o tipo de problema" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {TIPOS_PROBLEMA.map((tipo) => (
                            <SelectItem key={tipo} value={tipo} data-testid={`option-tipo-${tipo}`}>
                              {tipo}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="prioridade"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">
                        Prioridade <span className="text-destructive">*</span>
                      </FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger className="h-12" data-testid="select-prioridade">
                            <SelectValue placeholder="Selecione a prioridade" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {PRIORIDADES.map((prioridade) => (
                            <SelectItem key={prioridade} value={prioridade} data-testid={`option-prioridade-${prioridade}`}>
                              {PRIORIDADE_LABELS[prioridade]}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="descricao"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium">
                        Descrição do Problema <span className="text-destructive">*</span>
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Descreva o problema com o máximo de detalhes possível"
                          className="min-h-32 resize-none"
                          {...field}
                          data-testid="input-descricao"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {successMessage && (
                  <Alert className="bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
                    <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
                    <AlertDescription className="text-green-800 dark:text-green-200">
                      {successMessage}
                    </AlertDescription>
                  </Alert>
                )}

                <div className="flex justify-end">
                  <Button
                    type="submit"
                    size="default"
                    className="px-8"
                    disabled={createChamado.isPending}
                    data-testid="button-submit"
                  >
                    {createChamado.isPending ? (
                      <>Enviando...</>
                    ) : (
                      <>
                        <Plus className="w-5 h-5 mr-2" />
                        Abrir Chamado
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
