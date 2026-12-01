class Movie {
  constructor(
    public readonly id: number,
    public readonly name: string,
    public readonly price: number,
    public readonly year: number,
    public readonly country: string,
    public readonly slogan: string,
    public readonly genre: string,
    public readonly time: string,
  ) {}
}

export default Movie;