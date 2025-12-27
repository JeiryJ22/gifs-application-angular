import { GifsInterface } from '../interfaces/gifs.interface';
import { GiphyItem } from '../interfaces/giphy.interfaces';
export class GifMapper {
  static mapGiphyItemToGif(GiphyItem: GiphyItem): GifsInterface {
    return {
      id: GiphyItem.id,
      title: GiphyItem.title,
      altText: GiphyItem.alt_text,
      imageUrl: GiphyItem.images.original.url,
    };
  }

  static mapGiphyItemsToGifArray(items: GiphyItem[]): GifsInterface[] {
    return items.map(this.mapGiphyItemToGif);
  }
}
