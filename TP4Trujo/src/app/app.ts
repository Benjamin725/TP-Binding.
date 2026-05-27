//importamos component para poder crear el componente
import { Component, signal } from '@angular/core';
// ngclass nos permite aplicar o quitar clases css segun condiciones desde el html
import { NgClass } from '@angular/common';

//DESAFIO--
//una interface define la "forma" de un objeto- que propiedadds tiene y de que tipo
//es ts puro_ no es de angular
//gracias a esto, si creamos una publicacion sin "likes", ts nos avisa
interface Publicacion{
  id:number//identificador unico de cada publicacion
  texto:string//el cot
  likes:number
}

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [NgClass],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
//DATOS DE PERFIL
//estos son los datos que vamos a mostrar con {{}} e [src] en el html
export class App {
  protected readonly title = signal('TP4Trujo');

  // Datos del perfil — tipos TypeScript obligatorios 
  nombre:     string  = 'Benjamin'; 
  usuario:    string  = '@Benja777'; 
  bio:        string  = 'Estudiante de desarrollo web · CET N° 30'; 
  urlFoto:    string  = 'https://i.pinimg.com/originals/c9/d1/54/c9d15485d2f66b021dd451b4951d3ef3.jpg'; 
  seguidores: number  = 842; //numero- va a cambiar cuando sigamos/dejamos de seguir
  seguidos:   number  = 153; //numero- solo lectura en este practico

  //estos dos son boolean - controlan los estilos y textos dinamicos
  estaOnline: boolean = true; 
  siguiendo:  boolean = false; 
 
//DESAFIO- array de publicaciones-
//Publicacion[] significa "array de objetos del tipo publicacion"
//cada objeto cumple la interface que definimos arriba:id,textoy likes
  publicaciones: Publicacion[]=[

    {id:1,texto:'papeando a jeremias🙀🔥',likes:67},
{id:2,texto:'Metro 2033 Redux, Es el mejor?🤨🔥',likes:2033},
{id:3,texto:'PC VS CONSOLA👌😎',likes:15}
  ]

  // Método para el botón seguir 
  //void significa que el metodo no devuelve ningun valor- solo ejecuta acciones
  toggleSeguir(): void { 
    this.siguiendo = !this.siguiendo; // alterna entre true y false

    if (this.siguiendo) { 
      this.seguidores++; //si ahora estoy siguiendo - sumo 1

    } else { 
      this.seguidores--; //si deje de seguir - resto 1
    } 
  
  //angular ve el cambio en seguidores y actualiza el numero en pantalla solo
  }

  // Método para cambiar el estado online 
  toggleOnline(): void { 
    this.estaOnline = !this.estaOnline; //alterna entre online y desconectado
    //cuando cambia, el borde de la foto y el badge se actualizan solos en el html
  } 


  //DESAFIO- metodo darlike
  //recibe una publicacion como parametro - el tipo es la interface que definimos
  //pub es el objet publicacion especifico al que le dieron like
  darlike(pub: Publicacion):void{
    pub.likes++;// le suma 1 a los likes de esa publicacion - no de todas
  }
} 

