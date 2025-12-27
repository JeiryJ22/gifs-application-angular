import { Component, inject, signal } from '@angular/core';
import { GifsList } from '../../components/gifs-list/gifs-list';
import { GifService } from '../../services/gifs.service';
import { GifsInterface } from '../../interfaces/gifs.interface';
import { Subject, switchMap } from 'rxjs';

@Component({
  selector: 'app-search-page',
  imports: [GifsList],
  templateUrl: './search-page.html',
})
export class SearchPage {
  gifsService = inject(GifService);
  gifs = signal<GifsInterface[]>([]);

  private searchSubject = new Subject<string>();

  constructor() {
    this.searchSubject
      .pipe(
        switchMap((query) => this.gifsService.searchGifs(query)) // Cancela petic anterior
      )
      .subscribe((resp) => {
        this.gifs.set(resp);
      });
  }

  onSearch(query: string) {
    this.searchSubject.next(query); // emite el valor y ya
  }
}
