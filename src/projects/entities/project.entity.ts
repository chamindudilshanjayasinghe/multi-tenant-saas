import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Project extends Document {
  @Prop()
  name: string;

  @Prop()
  description: string;

  @Prop()
  tenantId: string;

  @Prop()
  ownerId: string;
}

export const ProjectSchema = SchemaFactory.createForClass(Project);
