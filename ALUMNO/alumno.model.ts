
export class Alumno {


  constructor(
    public nombre: string,
    public edad: number,
    public carne: string
  ) {
    
  }


  

  public get obtenerNombre(): string {
    return this.nombre;
  }

  public get obtenerMatricula(): string {
    return this.carne;
  }

  
  public get obtenerEdad(): number {
    return this.edad;
  }
}