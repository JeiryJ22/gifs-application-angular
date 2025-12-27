import { GifService } from './../../services/gifs.service';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { GifsList } from '../../components/gifs-list/gifs-list';


@Component({
  selector: 'gifs-history',
  imports: [GifsList],
  templateUrl: './gifs-history.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GifsHistory {

  gifService = inject(GifService);

  query = toSignal(inject(ActivatedRoute).params.pipe(
    map(params => params['query'] ?? 'No query value')
  ));

  gifsByKey = computed(() => this.gifService.getHistoryGifs(this.query()));
}
