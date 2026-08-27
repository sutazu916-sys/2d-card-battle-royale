/**
 * 2D Card Battle Royale - Configuration Types
 */

// ================== サーバー設定 ==================
export interface ServerConfig {
  port: number;
  host: string;
  env: 'development' | 'staging' | 'production';
  database: DatabaseConfig;
  redis: RedisConfig;
  logging: LoggingConfig;
}

export interface DatabaseConfig {
  host: string;
  port: number;
  database: string;
  username: string;
  password: string;
  ssl: boolean;
}

export interface RedisConfig {
  host: string;
  port: number;
  password?: string;
  db: number;
}

export interface LoggingConfig {
  level: 'debug' | 'info' | 'warn' | 'error';
  format: 'json' | 'text';
  file?: string;
}

// ================== クライアント設定 ==================
export interface ClientConfig {
  apiEndpoint: string;
  wsEndpoint: string;
  gameTickRate: number;
  renderTickRate: number;
  debugMode: boolean;
}

// ================== マッチメイキング ==================
export interface MatchmakingConfig {
  minPlayers: number;
  maxPlayers: number;
  maxWaitTime: number;        // ミリ秒
  skillBasedMatching: boolean;
  regionLocking: boolean;
}

export interface RankingConfig {
  enabled: boolean;
  resetInterval: 'weekly' | 'monthly' | 'seasonal';
  ranks: {
    name: string;
    minRating: number;
    maxRating: number;
  }[];
}
