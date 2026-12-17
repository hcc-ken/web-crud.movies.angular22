import {inject, Service, signal} from '@angular/core';
import {HttpClient, httpResource} from '@angular/common/http';
import {environment} from '../environment/environment';
import {MoviePayload} from '../common/models/movie.model';
import {firstValueFrom} from 'rxjs';

@Service()
export class MovieService {
  private readonly httpClient: HttpClient = inject(HttpClient);

  readonly currentPage = signal(1); // La página actual que se está mostrando
  readonly pageSize = signal(10); // La maxima cantidad de películas que se mostrarán por página

  // Variables para controlar mutacion. Es decir que no se pueda realizar otra petición mientras se está realizando otra
  readonly isMutating = signal(false);
  readonly mutationError = signal<string | null>(null);

  // Empieza el CRUD
  //GET
  readonly moviesResource = httpResource<ApiResponseMovies>(() => ({
    url: environment.urlBase + '/paginated',
    params: {
        page: this.currentPage(), //poner parentesis para obtener el valor de la señal. Si no se pone, se obtiene la referencia a la señal y no el valor
        pageSize: this.pageSize(),
    }
  }));

  readonly genresResource = httpResource(() => environment.urlBase + '/genres');

  constructor() {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        this.reloadAll();
      }
    })
  }

  private reloadAll() {
    this.moviesResource.reload();
    this.genresResource.reload();
  }

  setPage(page: number) {
    if (page >= 1) {
      this.currentPage.set(page);
    }
  }

  //POST
  async createMovie(payload: MoviePayload) {
    this.isMutating.set(true);
    this.mutationError.set(null);

    try {
      const data = await firstValueFrom(this.httpClient.post(environment.urlBase, payload));
      console.log(data);
      this.reloadAll();
    } catch (e: any) {
      console.error(e);
      this.mutationError.set(e.message);
      throw e;
    } finally {
      this.isMutating.set(false);
    }
  }
}
