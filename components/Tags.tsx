import { TAGS } from '@/lib/brand';

export function Tags() {
  return <ul className="tags">{TAGS.map((tag) => <li key={tag}>{tag}</li>)}</ul>;
}
