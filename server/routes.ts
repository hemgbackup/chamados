import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertChamadoSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import QRCode from "qrcode";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/chamados", async (req, res) => {
    try {
      const chamados = await storage.getAllChamados();
      res.json(chamados);
    } catch (error) {
      console.error("Error fetching chamados:", error);
      res.status(500).json({ error: "Erro ao buscar chamados" });
    }
  });

  app.post("/api/chamados", async (req, res) => {
    try {
      const validatedData = insertChamadoSchema.parse(req.body);
      const chamado = await storage.createChamado(validatedData);
      res.status(201).json(chamado);
    } catch (error: any) {
      if (error.name === "ZodError") {
        const validationError = fromZodError(error);
        res.status(400).json({ error: validationError.message });
      } else {
        console.error("Error creating chamado:", error);
        res.status(500).json({ error: "Erro ao criar chamado" });
      }
    }
  });

  app.patch("/api/chamados/:id/resolver", async (req, res) => {
    try {
      const { id } = req.params;
      const chamado = await storage.updateChamadoStatus(id, "resolvido");
      
      if (!chamado) {
        res.status(404).json({ error: "Chamado não encontrado" });
        return;
      }
      
      res.json(chamado);
    } catch (error) {
      console.error("Error updating chamado:", error);
      res.status(500).json({ error: "Erro ao atualizar chamado" });
    }
  });

  app.get("/api/qrcode", async (req, res) => {
    try {
      const baseUrl = req.protocol + "://" + req.get("host");
      const url = `${baseUrl}/abrir`;
      
      const qrCodeDataUrl = await QRCode.toDataURL(url, {
        width: 300,
        margin: 2,
        color: {
          dark: "#0891B2",
          light: "#FFFFFF"
        }
      });
      
      res.json({ 
        url, 
        qrCodeDataUrl,
        message: "QR Code gerado com sucesso"
      });
    } catch (error) {
      console.error("Error generating QR code:", error);
      res.status(500).json({ error: "Erro ao gerar QR Code" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
