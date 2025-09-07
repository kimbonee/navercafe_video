
export interface NaverVideo {
  source: string;
  // There are other properties, but we only need the source.
}

export interface NaverVideoList {
  list: NaverVideo[];
}

export interface NaverVideoApiResponse {
  videos: NaverVideoList;
}
