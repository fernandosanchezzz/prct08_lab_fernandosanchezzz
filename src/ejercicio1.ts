import * as fs from "fs";
import * as path from "path";

/**
 * Crea un backup de un directorio en una ubicacion de destino.
 * 
 * @param ori origen
 * @param dest destino
 */
export function crearBackup (ori: string, dest: string){
    if(!fs.existsSync(ori)){
        console.log("Errror no existe el fichero");
        return
    }

    const name = dest + path.basename(ori);
    const fecha = new Date();

    const destFecha = "_" + fecha.getFullYear() + fecha.getMonth() + fecha.getDay() +fecha.getHours() + fecha.getMinutes() + fecha.getSeconds();     
    
    const finalName = path.join(name, destFecha);

    copiarArchivos(ori, finalName);
}



/**
 * Copia los elementos de la ubicacion de origen en la de destino.
 * 
 * @param ori origen
 * @param dest destino
 */
export function copiarArchivos(ori: string, dest: string) {

    fs.mkdirSync(dest, {recursive: true});  

    const contenido = fs.readdirSync(ori); 

    fs.cpSync(ori, dest, {recursive: true});
}
 


export function restaurarBackup(ori: string, dest: string) {

    if (!fs.existsSync(ori)){
        console.log("Errror no existe el backup");
        return;
    }

    let count = 0;
    const elementos = fs.readdirSync(ori);

    fs.cpSync(ori, dest, {recursive: true});
    count++;

}
