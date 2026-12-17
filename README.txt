CLASE NESTJS 16 diciembre 2026
// acceder a la app desde browser:
http://localhost:100/navvar-principal
abrir una seción de powershell y escribir:
$host.UI.RawUI.WindowTitle = "nestjsEnRuntyme"

cd c:\reposclonados\programacion3RenatoPilamonta


git switch -c frameworkBackendNestjs
md nestjsEjercicios
cd nestjsEjercicios
ni creandoProyectoConLaCliDeNest.js
nest new ejercicioCrearProyecto

// crear proyecto con javascript en lugar de typescript
nest new ejercicioCrearProyecto --language js --package-manager npm

cd C:\reposclonados\programacion3RenatoPilamonta\proyecto1FrameworkNestjs\proyecto-ejm1-con-typescript-por-defoult                                                                                                                                                                           
se cambió el nombre del dir:

nest new proyectoEjemploNumero1

el framework nest inyecta por defecto un servicio por módulo.

ren -path C:\reposclonados\programacion3RenatoPilamonta/proyecto1FrameworkNestjs/proyecto-ejemplo-numero1 proyectoEjmNumero1
rm proyecto1FrameworkNestjs/proyectoEjmNumero1 -recurse
nest new ProyectoEjm1ConTypescriptPorDefoult
dentro de main.ts está imbocada una función de nombre botstrap.

//Abriendo main.ts
Code --new-window C:\reposclonados\programacion3RenatoPilamonta\proyecto1FrameworkNestjs\proyecto-ejm1-con-typescript-por-defoult\src\main.ts
Cambiar la línea:
Original:  await app.listen(process.env.PORT ?? 1300);
modificado:  await app.listen(process.env.PORT ?? 100);

// imprimir las propiedades del objeto app
Object.keys(app)

// abrir main.ts
Code --new-window C:\reposclonados\programacion3RenatoPilamonta\proyecto1FrameworkNestjs\proyecto-ejm1-con-typescript-por-defoult\src\main.ts


// iniciar el servidor de nest par poder axeder al objeto app en runtime.
cd C:\reposclonados\programacion3RenatoPilamonta\proyecto1FrameworkNestjs\proyecto-ejm1-con-typescript-por-defoult
npm run start:dev

ls -dir -name -path C:\reposclonados\programacion3RenatoPilamonta\nestjsEjercicios
ni C:\reposclonados\programacion3RenatoPilamonta\nestjsEjercicios\iniciarElServidorDeNestpParaPoderAxederAlObjetoAppEnRuntime.ts
code --new-window C:\reposclonados\programacion3RenatoPilamonta\nestjsEjercicios\iniciarElServidorDeNestpParaPoderAxederAlObjetoAppEnRuntime.ts

// creando un archivo repl.ts en el dir root del proyecto
cd C:\reposclonados\programacion3RenatoPi   lamonta\proyecto1FrameworkNestjs\proyecto-ejm1-con-typescript-por-defoult
ni C:\reposclonados\programacion3RenatoPilamonta\proyecto1FrameworkNestjs\proyecto-ejm1-con-typescript-por-defoult\src\repl.ts
code --new-window C:\reposclonados\programacion3RenatoPilamonta\proyecto1FrameworkNestjs\proyecto-ejm1-con-typescript-por-defoult\src\repl.ts

//iniciar la consola interactiva repl
npm run start -- --watch --entryFile repl

// abrir el package.json
code --new-window C:\reposclonados\programacion3RenatoPilamonta\proyecto1FrameworkNestjs\proyecto-ejm1-con-typescript-por-defoult\package.json
se ha modificado la key "description", la key "author",

git add .
git commit -m "se ha modificado la key "description", la key "author""
git push origin frameworkBackendNestjs

// establecer la ruta absoluta para contenido multimedia como videos audios imágenes:
cd C:\reposclonados\programacion3RenatoPilamonta\proyecto1FrameworkNestjs\proyecto-ejm1-con-typescript-por-defoult\src
md multimedia
cd multimedia
Code --new-window C:\reposclonados\programacion3RenatoPilamonta\proyecto1FrameworkNestjs\proyecto-ejm1-con-typescript-por-defoult\src\main.ts
// agregamos en main.ts antes de la  llave de cierre que finaliza el bloque de código ejecutable de la función boostrap.
app.useStaticAssets("C:/reposclonados/programacion3RenatoPilamonta/proyecto1FrameworkNestjs/proyecto-ejm1-con-typescript-por-defoult/src/multimedia");

git add .
git commit -m "establecer la ruta absoluta para contenido multimedia como videos audios imágenes"
git push origin frameworkBackendNestjs

// crear un dir para contener documentos html de la webapp. A la altura de package.json:
md htmlWebapp
ni navVarPrincipalWebApp.html
code --new-window C:\reposclonados\programacion3RenatoPilamonta\proyecto1FrameworkNestjs\proyecto-ejm1-con-typescript-por-defoult\htmlWebapp\navVarPrincipalWebApp.html



// agregar un controlador al proyecto con la cli de nest
nest g co usuarios --no-spec --flat
code --new-window C:\reposclonados\programacion3RenatoPilamonta\proyecto1FrameworkNestjs\proyecto-ejm1-con-typescript-por-defoult\src\usuarios.controller.ts

// agregar un controlador al proyecto con la cli de nest
Push-Location "C:\reposclonados\programacion3RenatoPilamonta\proyecto1FrameworkNestjs\proyecto-ejm1-con-typescript-por-defoult"; try { nest g co navvarPrincipal --no-spec --flat } finally { Pop-Location }
code --new-window C:\reposclonados\programacion3RenatoPilamonta\proyecto1FrameworkNestjs\proyecto-ejm1-con-typescript-por-defoult\src\navvar-principal.controller.ts
