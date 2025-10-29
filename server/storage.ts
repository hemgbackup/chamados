import { type Chamado, type InsertChamado, chamados } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";
import { randomUUID } from "crypto";

export interface IStorage {
  createChamado(chamado: InsertChamado): Promise<Chamado>;
  getAllChamados(): Promise<Chamado[]>;
  getChamadoById(id: string): Promise<Chamado | undefined>;
  updateChamadoStatus(id: string, status: string): Promise<Chamado | undefined>;
}

export class DatabaseStorage implements IStorage {
  async createChamado(insertChamado: InsertChamado): Promise<Chamado> {
    const id = randomUUID();
    const chamado: Chamado = {
      ...insertChamado,
      id,
      dataHora: new Date(),
      status: "aberto",
    };
    
    const [created] = await db
      .insert(chamados)
      .values(chamado)
      .returning();
    
    return created;
  }

  async getAllChamados(): Promise<Chamado[]> {
    const result = await db
      .select()
      .from(chamados)
      .orderBy(desc(chamados.dataHora));
    
    return result;
  }

  async getChamadoById(id: string): Promise<Chamado | undefined> {
    const [chamado] = await db
      .select()
      .from(chamados)
      .where(eq(chamados.id, id));
    
    return chamado || undefined;
  }

  async updateChamadoStatus(id: string, status: string): Promise<Chamado | undefined> {
    const [updated] = await db
      .update(chamados)
      .set({ status })
      .where(eq(chamados.id, id))
      .returning();
    
    return updated || undefined;
  }
}

export const storage = new DatabaseStorage();
