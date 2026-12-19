export interface GitSchema {
  category: number;
  github: string;
  name: string;
  star: number;
  formattedStarNum: string;
  lastUpdate?: string;
  inactiveDate: string;
  img?: string;
}

export interface GitParseResult {
  star: number;
  formattedStarNum: string;
  lastUpdate: string;
}
