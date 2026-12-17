import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuariosController } from './usuarios.controller';
import { NavvarPrincipalController } from './navvar-principal.controller';

@Module({
  imports: [],
  controllers: [AppController, UsuariosController, NavvarPrincipalController],
  providers: [AppService],
})
export class AppModule {}
