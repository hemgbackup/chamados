import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const chamados = pgTable("chamados", {
  id: varchar("id", { length: 255 }).primaryKey(),
  nomeColaborador: text("nome_colaborador").notNull(),
  setor: text("setor").notNull(),
  tipoproblema: text("tipo_problema").notNull(),
  descricao: text("descricao").notNull(),
  prioridade: text("prioridade").notNull().default("media"),
  dataHora: timestamp("data_hora", { mode: "date" }).notNull(),
  status: text("status").notNull().default("aberto"),
});

export const insertChamadoSchema = createInsertSchema(chamados).omit({
  id: true,
  dataHora: true,
  status: true,
}).extend({
  nomeColaborador: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
  setor: z.enum(["Administração", "Enfermagem", "Psicologia", "Farmácia", "Refeitório", "Manutenção", "Financeiro"], {
    errorMap: () => ({ message: "Selecione um setor válido" })
  }),
  tipoproblema: z.enum(["Computador", "Impressora", "Internet", "Sistema", "Outro"], {
    errorMap: () => ({ message: "Selecione um tipo de problema válido" })
  }),
  descricao: z.string().min(10, "Descrição deve ter pelo menos 10 caracteres"),
  prioridade: z.enum(["baixa", "media", "alta", "urgente"], {
    errorMap: () => ({ message: "Selecione uma prioridade válida" })
  }).default("media"),
});

export type InsertChamado = z.infer<typeof insertChamadoSchema>;
export type Chamado = typeof chamados.$inferSelect;

export const SETORES = ["Administração", "Enfermagem", "Psicologia", "Farmácia", "Refeitório", "Manutenção", "Financeiro"] as const;
export const TIPOS_PROBLEMA = ["Computador", "Impressora", "Internet", "Sistema", "Outro"] as const;
export const PRIORIDADES = ["baixa", "media", "alta", "urgente"] as const;

export const PRIORIDADE_LABELS: Record<string, string> = {
  baixa: "Baixa",
  media: "Média",
  alta: "Alta",
  urgente: "Urgente"
};

export const PRIORIDADE_COLORS: Record<string, string> = {
  baixa: "default",
  media: "secondary",
  alta: "destructive",
  urgente: "destructive"
};
