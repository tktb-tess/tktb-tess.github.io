export interface PageData {
  readonly title: string;
  readonly description?: string | undefined;
}

export type PageDataMap = ReadonlyMap<string, PageData>;

const pageDataMap: PageDataMap = new Map();

export function getPageData(path: string): PageData {
  const data = pageDataMap.get(path);

  if (data == null) {
    throw Error('PageData is missing');
  }

  return data;
}
