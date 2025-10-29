import { type Chamado, type InsertChamado } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createChamado(chamado: InsertChamado): Promise<Chamado>;
  getAllChamados(): Promise<Chamado[]>;
  getChamadoById(id: string): Promise<Chamado | undefined>;
  updateChamadoStatus(id: string, status: string): Promise<Chamado | undefined>;
}

export class MemStorage implements IStorage {
  private chamados: Map<string, Chamado>;

  constructor() {
    this.chamados = new Map();
  }

  async createChamado(insertChamado: InsertChamado): Promise<Chamado> {
    const id = randomUUID();
    const chamado: Chamado = {
      ...insertChamado,
      id,
      dataHora: new Date(),
      status: "aberto",
    };
    this.chamados.set(id, chamado);
    return chamado;
  }

  async getAllChamados(): Promise<Chamado[]> {
    return Array.from(this.chamados.values()).sort(
      (a, b) => new Date(b.dataHora).getTime() - new Date(a.dataHora).getTime()
    );
  }

  async getChamadoById(id: string): Promise<Chamado | undefined> {
    return this.chamados.get(id);
  }

  async updateChamadoStatus(id: string, status: string): Promise<Chamado | undefined> {
    const chamado = this.chamados.get(id);
    if (!chamado) {
      return undefined;
    }
    const updatedChamado = { ...chamado, status };
    this.chamados.set(id, updatedChamado);
    return updatedChamado;
  }
}

export const storage = new MemStorage();
