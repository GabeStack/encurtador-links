// controllers/UrlController.ts
import { type Request, type Response } from "express";
import { customAlphabet } from "nanoid";
import { UrlModel, type Url } from "../models/url.js";
import type { HydratedDocument } from "mongoose";

const nanoid = customAlphabet("0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ", 6);

export class UrlController {
  
  public async shorten(req: Request, res: Response): Promise<Response> {
    try {
      const { origenUrl } = req.body;

      if (!origenUrl || !/^https?:\/\//i.test(origenUrl)) {
        return res.status(400).json({ error: "URL inválida. Use http:// ou https://" });
      }

      const existingUrl = await UrlModel.findOne({ origenUrl });
      if (existingUrl) {
        return res.status(200).json(existingUrl);
      }

      const hash = nanoid();
      const shortUrl = `${process.env.BASE_URL}/${hash}`;

      const newUrl = await UrlModel.create({ origenUrl, hash, shortUrl });

      return res.status(201).json(newUrl);
    } catch (error) {
      console.error("Erro ao encurtar URL:", error);
      return res.status(500).json({ error: "Erro interno ao processar solicitação" });
    }
  }

  // ✅ Correção 1: Assinatura do retorno
  public async redirect(req: Request, res: Response): Promise<void> {
    try {
      const { hash } = req.params;

      // ✅ Correção 2: Type guard para garantir que hash é string
      if (typeof hash !== "string" || !hash) {
        res.status(400).json({ error: "Hash inválido" });
        return;
      }

      // ✅ Correção 3: Tipagem explícita do documento retornado
      const urlRecord: HydratedDocument<Url> | null = await UrlModel.findOne({ hash });
      
      if (!urlRecord) {
        res.status(404).json({ error: "Link não encontrado ou expirado" });
        return;
      }

      // ✅ Agora o TypeScript reconhece .save() em HydratedDocument

      await urlRecord.save();

      // ✅ res.redirect() não precisa de return quando o retorno é void
      res.redirect(302, urlRecord.origenUrl);
      
    } catch (error) {
      console.error("Erro ao redirecionar:", error);
      res.status(500).json({ error: "Erro interno ao processar redirecionamento" });
    }
  }
}