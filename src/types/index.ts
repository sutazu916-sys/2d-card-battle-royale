/**
 * 2D Card Battle Royale - Core Type Definitions
 */

// ================== 基本型 ==================
export type UUID = string & { readonly __uuid: unique symbol };
export type GridCoord = { x: number; y: number };
export type Vector2 = { x: number; y: number };

// UUID生成関数
export function generateUUID(): UUID {
  return (crypto.randomUUID() as unknown as UUID);
}

// ================== ゲーム状態 ==================
export enum GamePhase {
  LOBBY = 'LOBBY',           // ロビー（プレイヤー集合中）
  LOADING = 'LOADING',       // ロード中
  PLAYING = 'PLAYING',       // ゲーム進行中
  ZONE_WARNING = 'ZONE_WARNING', // ゾーン縮小警告
  ENDED = 'ENDED',           // ゲーム終了
}

export interface GameState {
  id: UUID;
  phase: GamePhase;
  startedAt: number;
  currentTime: number;
  mapSize: number;           // グリッドサイズ (e.g., 512)
  players: Map<UUID, Player>;
  zone: Zone;
  buildings: Building[];
  loot: LootBox[];
  projectiles: Projectile[];
  effects: GameEffect[];
  winner?: UUID;              // 最後の生存プレイヤー
}

// ================== プレイヤー ==================
export interface Player {
  id: UUID;
  name: string;
  level: number;
  exp: number;
  hp: number;
  maxHp: number;
  shield: number;
  maxShield: number;
  position: GridCoord;
  rotation: number;          // 向き（度数法）
  velocity: Vector2;
  
  // リソース
  materials: MaterialResources;
  
  // カード・スキル
  deck: Card[];
  hand: Card[];
  activeSkills: Skill[];
  
  // ステータス
  job: Job;
  stats: PlayerStats;
  buffs: StatusEffect[];
  debuffs: StatusEffect[];
  
  // UI状態
  isAlive: boolean;
  lastDamageTime: number;
  lastActionTime: number;
  
  // 装備
  equippedWeapon?: Card;
  buildingCard?: Card;
  
  // 認証
  deviceId: UUID;
  transferCode?: string;      // 引き継ぎコード
}

export interface PlayerStats {
  attackPower: number;
  defense: number;
  attackSpeed: number;
  criticalRate: number;       // 0.0 - 1.0
  criticalDamage: number;     // 倍率 (e.g., 1.5)
  movementSpeed: number;
  visionRange: number;        // 視野範囲
}

export interface MaterialResources {
  wood: number;    // 木材
  stone: number;   // 石材
  iron: number;    // 鉄
}

export enum Job {
  WARRIOR = 'WARRIOR',        // 戦士（攻撃高）
  MAGE = 'MAGE',              // 魔法使い（スキル強化）
  RANGER = 'RANGER',          // レンジャー（速度高）
  PALADIN = 'PALADIN',        // パラディン（防御高）
}

// ================== カード・スキル ==================
export enum CardType {
  WEAPON = 'WEAPON',          // 武器（銃、弓、剣など）
  SKILL = 'SKILL',            // スキル（範囲攻撃、バフなど）
  DEFENSE = 'DEFENSE',        // 防御（シールド、回復など）
  BUILDING = 'BUILDING',      // 建築（壁、階段、床など）
}

export enum CardRarity {
  COMMON = 'COMMON',
  UNCOMMON = 'UNCOMMON',
  RARE = 'RARE',
  EPIC = 'EPIC',
  LEGENDARY = 'LEGENDARY',
}

export interface Card {
  id: UUID;
  name: string;
  type: CardType;
  rarity: CardRarity;
  level: number;              // カードレベル
  description: string;
  
  // コスト
  manaCost?: number;          // マナコスト
  materialCost?: MaterialResources; // 資材コスト
  
  // 効果
  damageDealt?: number;
  damageReduction?: number;
  healing?: number;
  effectRadius?: number;      // 範囲効果
  duration?: number;          // 効果時間（ミリ秒）
  
  // 建築カード専用
  buildingType?: BuildingType;
  buildingHp?: number;
  
  // 武器カード専用
  attackSpeed?: number;
  range?: number;
  projectileSpeed?: number;
  
  // スキルカード専用
  cooldown?: number;          // クールタイム（ミリ秒）
  
  // その他
  iconUrl?: string;
  effect?: () => void;         // カード効果実行関数
}

export interface Skill {
  id: UUID;
  name: string;
  description: string;
  cooldown: number;           // クールタイム（ミリ秒）
  lastUsedTime: number;
  manaCost: number;
  damageDealt: number;
  range: number;
  execute: (player: Player, target: GridCoord) => void;
}

// ================== 建築システム ==================
export enum BuildingType {
  WALL = 'WALL',              // 壁（平面）
  STAIRS = 'STAIRS',          // 階段（高さ1上昇）
  FLOOR = 'FLOOR',            // 床（上方向への移動）
  CEILING = 'CEILING',        // 天井（上からの攻撃防止）
  RAMP = 'RAMP',              // スロープ
}

export interface Building {
  id: UUID;
  type: BuildingType;
  position: GridCoord;
  height: number;             // Z軸方向の高さ
  owner: UUID;                // プレイヤーID
  hp: number;
  maxHp: number;
  createdAt: number;
  material: 'wood' | 'stone' | 'iron';
}

export interface BuildingCost {
  type: BuildingType;
  material: MaterialResources;
  buildTime: number;          // ミリ秒
}

// ================== ゾーン管理 ==================
export interface Zone {
  safeRadius: number;         // 安全エリアの半径
  damageRadius: number;       // ダメージエリアの半径
  centerPosition: GridCoord;
  damagePerSecond: number;    // ゾーン内のダメージ/秒
  shrinkStartTime: number;    // 縮小開始時刻
  shrinkDuration: number;     // 縮小時間（ミリ秒）
  stage: number;              // 現在のゾーン段階 (1-5)
}

export interface ZoneShrinkSchedule {
  stage: number;
  startTime: number;          // ゲーム開始からの時間
  duration: number;           // 縮小に要する時間
  newRadius: number;
  damagePerSecond: number;
}

// ================== ロット・宝箱 ==================
export interface LootBox {
  id: UUID;
  position: GridCoord;
  rarity: CardRarity;
  opened: boolean;
  content: LootContent[];
  createdAt: number;
}

export interface LootContent {
  type: 'card' | 'material' | 'exp';
  card?: Card;
  material?: { type: keyof MaterialResources; amount: number };
  exp?: number;
}

// ================== ダメージ・効果 ==================
export interface DamageEvent {
  source: UUID;               // 攻撃者
  target: UUID;               // 被害者
  amount: number;
  type: 'physical' | 'magic' | 'truedamage';
  isCritical: boolean;
  timestamp: number;
}

export interface StatusEffect {
  id: UUID;
  type: EffectType;
  source: UUID;               // 付与者
  target: UUID;               // 対象者
  duration: number;           // 残り時間（ミリ秒）
  magnitude: number;          // 効果の大きさ
  appliedAt: number;
}

export enum EffectType {
  BURN = 'BURN',              // 継続ダメージ
  FREEZE = 'FREEZE',          // 移動速度低下
  STUN = 'STUN',              // 行動不可
  SHIELD = 'SHIELD',          // シールド付与
  HEAL_OVER_TIME = 'HEAL_OVER_TIME', // 継続回復
  ATTACK_BOOST = 'ATTACK_BOOST', // 攻撃力上昇
  DEFENSE_BOOST = 'DEFENSE_BOOST', // 防御力上昇
}

// ================== 弾丸・効果 ==================
export interface Projectile {
  id: UUID;
  source: UUID;               // 発射者
  position: Vector2;
  velocity: Vector2;
  damage: number;
  range: number;
  penetration: number;        // 貫通数
  speed: number;
  createdAt: number;
  card: Card;                 // 発射カード
}

export interface GameEffect {
  id: UUID;
  type: string;               // 'explosion', 'heal', 'buff' など
  position: GridCoord;
  radius: number;
  duration: number;           // 表示時間（ミリ秒）
  createdAt: number;
  particleCount?: number;
}

// ================== ネットワーク ==================
export enum MessageType {
  // クライアント→サーバー
  PLAYER_MOVE = 'PLAYER_MOVE',
  PLAYER_ATTACK = 'PLAYER_ATTACK',
  PLAY_CARD = 'PLAY_CARD',
  BUILD = 'BUILD',
  LOOT = 'LOOT',
  
  // サーバー→クライアント
  GAME_STATE = 'GAME_STATE',
  PLAYER_UPDATE = 'PLAYER_UPDATE',
  DAMAGE_EVENT = 'DAMAGE_EVENT',
  BUILDING_CREATED = 'BUILDING_CREATED',
  BUILDING_DESTROYED = 'BUILDING_DESTROYED',
  PLAYER_ELIMINATED = 'PLAYER_ELIMINATED',
  ZONE_SHRINK = 'ZONE_SHRINK',
  GAME_END = 'GAME_END',
}

export interface NetworkMessage {
  type: MessageType;
  playerId: UUID;
  timestamp: number;
  data: any;
}

// ================== 認証・セッション ==================
export interface AuthToken {
  playerId: UUID;
  deviceId: UUID;
  timestamp: number;
  expiresAt: number;
}

export interface TransferCode {
  code: string;               // 6文字のコード
  playerId: UUID;
  createdAt: number;
  expiresAt: number;
  usedAt?: number;
}

// ================== スキンコイン・ショップ ==================
export enum CosmeticType {
  SKIN = 'SKIN',              // キャラクタースキン
  SLEEVE = 'SLEEVE',          // カードスリーブ
  EFFECT = 'EFFECT',          // 攻撃エフェクト
  EMOTE = 'EMOTE',            // エモート
}

export interface Cosmetic {
  id: UUID;
  type: CosmeticType;
  name: string;
  description: string;
  skinCoins: number;          // 価格（スキンコイン）
  rarity: CardRarity;
  owned: boolean;
  equippedFor?: string;        // 'skin', 'sleeve' など
}

export interface PlayerInventory {
  cards: Card[];
  cosmetics: Cosmetic[];
  skinCoins: number;
  totalExp: number;
}

// ================== ユーティリティ型 ==================
export interface GameConfig {
  maxPlayers: number;
  mapSize: number;
  initialMaterials: MaterialResources;
  maxHandCards: number;
  gameTickRate: number;       // ゲームループのティックレート（Hz）
  zoneSchedule: ZoneShrinkSchedule[];
}

export interface GameResult {
  winner: UUID;
  players: PlayerResult[];
  duration: number;
  createdAt: number;
}

export interface PlayerResult {
  playerId: UUID;
  finalRank: number;
  killCount: number;
  exp: number;
  skinCoins: number;
  cardsDamaged: number;
}
