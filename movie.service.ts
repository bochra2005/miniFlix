import { movies, getNextMovieId, type IMovie, type IMovieInput, type IMoviePage } from "../models/movies.models.js";
import { ratings } from "../models/ratings.models.js";
import { lists } from "../models/lists.models.js";

// Les filtres de GET /api/movies, déjà vérifiés par le controller.
export interface IMovieFilters {
  q: string; // texte recherché dans le titre ("" = pas de recherche)
  genre: string; // genre exact ("" = tous les genres)
  sort: string; // "rating" | "year" | "title" | "" (pas de tri)
  page: number; // >= 1
  pageSize: number; // entre 1 et 50
}

// Liste des genres, sans doublons, triée par ordre alphabétique.
// Exemple : ["Action", "Adventure", "Animation", "Comedy", ...]
export function findAllGenres(): string[] {
  // À FAIRE (mission 2) : parcourir movies, puis movie.genres, et ajouter chaque genre
  // pas encore présent dans le résultat (includes). Terminer par .sort().
  let GenresList : string[] = [];
  for (const movie of movies){
    for (const genre of movie.genres){
      if(!GenresList.includes(genre)){
        GenresList.push(genre);
      }
    }
  }
  return GenresList.sort(); 
}

export function findMovieById(id: number): IMovie | undefined {
  // À FAIRE (mission 2) : utiliser movies.find(...)
  return movies.find(movie=> movie.id === id);
}

// Recherche + filtre + tri + pagination.
export function searchMovies(filters: IMovieFilters): IMoviePage {
  // À FAIRE (mission 3) :
  // 1. Recherche : garder les films dont le titre contient q, SANS tenir compte des majuscules
  let result = movies.filter((movie) => 
    movie.title.toLocaleLowerCase().includes(filters.q.toLocaleLowerCase())
  )
  //    (toLowerCase() des deux côtés). filter() renvoie un NOUVEAU tableau : parfait pour la suite.
  // 2. Genre : si genre n'est pas "", garder les films dont movie.genres contient ce genre.
  if (filters.genre !==""){
    result = result.filter ((movie) =>
    movie.genres.includes(filters.genre))
  }
  // 3. Tri :  "rating" -> ratingAverage décroissant | "year" -> année décroissante (plus récent d'abord)
  if (filters.sort === "rating") {
    result.sort((a, b) => b.ratingAverage - a.ratingAverage);
  } else if (filters.sort === "year") {
    result.sort((a, b) => b.year - a.year);
  } else if (filters.sort === "title") {
    result.sort((a, b) => a.title.localeCompare(b.title));
  }

  //           "title"  -> ordre alphabétique (a.title.localeCompare(b.title))
  // 4. Pagination : total = nombre de résultats ; items = slice((page - 1) * pageSize, page * pageSize)
  const total = result.length;
  const start = (filters.page - 1) * filters.pageSize;
  const end = filters.page * filters.pageSize;
  const items = result.slice(start, end);
  //    totalPages = Math.ceil(total / pageSize)
    const totalPages = Math.ceil(total / filters.pageSize);
  // 5. Renvoyer { items, page, pageSize, total, totalPages }
  return { 
    items : items,
    page : filters.page,
    pageSize : filters.pageSize,
    total : total,
    totalPages : totalPages }
}

// Crée un film : nouvel id (getNextMovieId), ratingAverage = 0, ratingCount = 0.
export function insertMovie(input: IMovieInput): IMovie {
  // À FAIRE (mission 8) : construire le film, l'ajouter avec movies.push(...), le renvoyer.
  throw new Error("Not implemented yet: insertMovie");
}

// Remplace les champs modifiables d'un film existant. Renvoie le film mis à jour (ou undefined).
export function replaceMovie(id: number, input: IMovieInput): IMovie | undefined {
  // À FAIRE (mission 8) : findIndex, puis movies[index] = { ...movies[index], ...input }
  // L'id, ratingAverage et ratingCount ne doivent PAS changer.
  throw new Error("Not implemented yet: replaceMovie");
}

// Supprime un film et renvoie le film supprimé (ou undefined s'il n'existe pas).
export function removeMovie(id: number): IMovie | undefined {
  // À FAIRE (mission 8) :
  // 1. findIndex, puis movies.splice(index, 1)   (rappel : impossible d'écrire "movies = movies.filter(...)")
  // 2. Bonus propreté : retirer aussi ses notes (ratings) et ses entrées dans les listes (lists).
  //    Astuce : parcourir le tableau à l'envers avec splice, pour ne pas sauter d'élément.
  throw new Error("Not implemented yet: removeMovie");
}
