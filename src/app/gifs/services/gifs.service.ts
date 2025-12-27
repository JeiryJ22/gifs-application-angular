import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { environment } from '@environmets/environment';
import type { GiphyResponse } from '../interfaces/giphy.interfaces';
import { GifsInterface } from '../interfaces/gifs.interface';
import { GifMapper } from '../mappper/gifs.mapper';
import { map, Observable, tap } from 'rxjs';

const GIF_KEY = 'gifs';

function loadFromLocalStorage() {
  const gifsLocalStorage = localStorage.getItem(GIF_KEY) ?? '{}';
  const gifs = JSON.parse(gifsLocalStorage);
  return gifs;
}

@Injectable({
  providedIn: 'root',
})
export class GifService {
  private http = inject(HttpClient);

  trendingGifs = signal<GifsInterface[]>([]);
  trendingGifsLoading = signal(true);

  searchHistory = signal<Record<string, GifsInterface[]>>(loadFromLocalStorage());
  searchHistoryKeys = computed(() => Object.keys(this.searchHistory()));

  constructor() {
    this.loadTrendingGifs();
  }

  localStorageData = effect(() => {
    const historyString = JSON.stringify(this.searchHistory());
    localStorage.setItem(GIF_KEY, historyString);
  });

  loadTrendingGifs() {
    this.http
      .get<GiphyResponse>(`${environment.giphyUrl}/gifs/trending`, {
        params: {
          api_key: environment.gifsApiKey,
          limit: 20,
        },
      })
      .subscribe((resp) => {
        const gifs = GifMapper.mapGiphyItemsToGifArray(resp.data);
        this.trendingGifs.set(gifs);
        this.trendingGifsLoading.set(false); //Luego de cargar
        console.log({ gifs });
      });
  }

  searchGifs(query: string): Observable<GifsInterface[]> {
    return this.http
      .get<GiphyResponse>(`${environment.giphyUrl}/gifs/search`, {
        params: {
          api_key: environment.gifsApiKey,
          limit: 20,
          q: query,
        },
      })
      .pipe(
        map(({ data }) => data),
        map((items) => GifMapper.mapGiphyItemsToGifArray(items)),
        //historial
        tap((items) => {
          this.searchHistory.update((history) => ({
            ...history,
            [query.toLowerCase()]: items,
          }));
        })
      );
  }

  getHistoryGifs(query: string): GifsInterface[] {
    return this.searchHistory()[query] ?? [];
  }
}
