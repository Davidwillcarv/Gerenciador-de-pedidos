import { PartialType } from '@nestjs/swagger';
import { CreateMiddlewererDto } from './create-middlewerer.dto';

export class UpdateMiddlewererDto extends PartialType(CreateMiddlewererDto) {}
