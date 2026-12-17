import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { CreateEventoDto } from '@apirestaurante/contracts';
import { TipoEvento } from './entities/evento.entity';
import { EventosService } from './eventos.service';
import { UpdateEventoEstadoDto } from '@apirestaurante/contracts';

@Controller('eventos')
export class EventosController {
  constructor(private readonly eventosService: EventosService) {}

  @Post()
  create(@Body() dto: CreateEventoDto) {
    return this.eventosService.create(dto);
  }

  @Get()
  findAll(
    @Query('publicado') publicado?: string,
    @Query('tipo') tipo?: TipoEvento,
  ) {
    return this.eventosService.findAll({ publicado, tipo });
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.eventosService.findOne(id);
  }

  @Patch(':id/estado')
  updateEstado(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateEventoEstadoDto,
  ) {
    return this.eventosService.updateEstado(id, dto.estado);
  }
@Put(':id')
update(
  @Param('id', ParseIntPipe) id: number,
  @Body() dto: Partial<CreateEventoDto>,
) {
  return this.eventosService.update(id, dto);
}
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.eventosService.remove(id);
  }
}