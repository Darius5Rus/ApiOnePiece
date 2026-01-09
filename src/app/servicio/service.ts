import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';       // cliente HTTP para hacer peticiones
import { Observable } from 'rxjs';                       // para tipar la respuesta como flujo observable

// Interfaz de SAGA
export interface Saga {
  id: number;
  title: string;
  saga_number: string;
  saga_chapitre: string;
  saga_volume: string;
  saga_episode: string;
}

// Interfaz de FRUTA
export interface Fruta{
    id: number;
    name: string;
    roman_name: string;
    type: string;
    description: string;
    filename: string;
    technicalFile : string
}

// Interfaz de SAGA
export interface SagaDetalle {
  id: number;
  saga_number: string;
  title: string;
  saga_chapitre: string;
  saga_volume: string;
  saga_episode: string;
}

export interface Arco {
  id: number;
  title: string;
  description: string;
  sagaId: number;
  saga: SagaDetalle; //Objeto anidado
}

// Interfaz de CAPITULOS

export interface Tome {
  id: number;
  tome_number: string;
  title: string;
  tome_japan_date_publish: string;
  tome_french_date_publish: string;
}

export interface Capitulo {
  id: number;
  chapter_number: string;
  title: string;
  description: string;
  tome: Tome;   // 👈 objeto anidado
}

// Interfaz de Personajes

export interface Personaje {
  id: number;
  name: string;
  job: string;
  size: string;
  birthday: string;
  age: string;
  crew: Crew;
}

//Interfaz de Barcos

export interface Crew {
  id: number;
  name: string;
  description: string | null;
  status: string;
  number: string;
  roman_name: string;
  total_prime: string;
  is_yonko: boolean;
}


export interface CharacterCaptain {
  id: number;
  name: string;
  size: string;
  job: string;
  status: string;
  age: string;
  bounty: string;
  crew: Crew;
  Fruta: Fruta;
}

export interface Barco {
  id: number;
  name: string;
  description: string;
  type: string;
  roman_name: string;
  crew: Crew;
  character_captain: CharacterCaptain;
}


@Injectable({
  providedIn: 'root',
})
export class Service {
  
 private apiUrl1 = 'https://api.api-onepiece.com/v2/sagas/en'; // La API de Sagas
 private apiUrl2 = 'https://api.api-onepiece.com/v2/fruits/en'; // La API de Frutas
 private apiUrl3 = 'https://api.api-onepiece.com/v2/arcs/en'; // La API de Arcos
 private apiUrl4 = 'https://api.api-onepiece.com/v2/chapters/en'; // La API de Capitulos
 private apiUrl5 = 'https://api.api-onepiece.com/v2/boats/en'; // La API de Barcos
 private apiUrl6 = 'https://api.api-onepiece.com/v2/characters/en'; // La API de Personajes

constructor(private http: HttpClient) { }

//Metodo de Sagas
  getSagas(): Observable<Saga[]> {
    return this.http.get<Saga[]>(this.apiUrl1);
  }
//Metodo de Frutas
  getFrutas(): Observable<Fruta[]>{
    return this.http.get<Fruta[]>(this.apiUrl2);
  }

//Metodo de Capitulos
    getCapitulos(): Observable<Capitulo[]> {
    return this.http.get<Capitulo[]>(this.apiUrl4);
  }

//Metodo de Arcos
  getArcos(): Observable<Arco[]> {
    return this.http.get<Arco[]>(this.apiUrl3);
  }
  
//Metodo de Personajes

  getPersonajes(): Observable<Personaje[]> {
    return this.http.get<Personaje[]>(this.apiUrl6);
  }

//Metodo de Barcos
  getBarcos(): Observable<Barco[]> {
    return this.http.get<Barco[]>(this.apiUrl5);
  }
  
}