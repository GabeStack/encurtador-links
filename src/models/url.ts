import { prop, getModelForClass } from "@typegoose/typegoose";

export class Url {
  @prop({ required: true })  
  public origenUrl!: string;

  @prop({ required: true, unique: true })
  public hash!: string;

  @prop({ required: true, unique: true })
  public shortUrl!: string;
}

// Gera o Model do Mongoose automaticamente a partir da classe
export const UrlModel = getModelForClass(Url);