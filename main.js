
const functions= require ('./function')
const fs=require('fs')


const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');
const { alias } = require('yargs');



const argv = yargs(hideBin(process.argv))
  .option('archivo', {
    alias: 'a',
    type: 'string',
    describe: 'nombre del archivo',
    demandOption: true
  })
.option('encoding',{
    alias:'e',
    type:'boolean',
    

})
.option('decoding',{
alias:'d',
type:'boolean',
 

})
  .argv;

if (argv.archivo&&argv.encoding) {

    fs.readFile(argv.archivo,"utf8",(err,data)=>{
       if (err) {
        console.log("hubo un error",err.message);
        return
       } 
       const archivo=functions.encoding(data)

        fs.writeFile(argv.archivo, archivo, 'utf8', (err) => {
      if (err) {
        console.error('No se pudo sobrescribir el archivo:', err.message);
      } else {
        console.log('Archivo modificado con encoding.');
      }

    
        });
  });

} else if (argv.archivo && argv.decoding) {
  fs.readFile(argv.archivo, 'utf8', (err, data) => {
    if (err) {
      console.log('hubo un error', err.message);
      return;
    }

    const archivo = functions.decoding(data);

    fs.writeFile(argv.archivo, archivo, 'utf8', (err) => {
      if (err) {
        console.error('No se pudo sobrescribir el archivo:', err.message);
      } else {
        console.log('Archivo modificado con decoding');
      }
    });
  });
}
      
        
       
    


