import { Controller, Get, Res } from '@nestjs/common';
import type { Response } from 'express';

@Controller('navvar-principal')
export class NavvarPrincipalController {
  @Get()
  devolverNavvarPrincipal(@Res() respuesta: Response) {
    respuesta.sendFile("C:/reposclonados/programacion3RenatoPilamonta/proyecto1FrameworkNestjs/proyecto-ejm1-con-typescript-por-defoult/htmlWebapp/navVarPrincipalWebApp.html");
  }
}