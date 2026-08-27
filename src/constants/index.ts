/**
 * 2D Card Battle Royale - Game Constants
 */

import { GameConfig, MaterialResources, ZoneShrinkSchedule, BuildingCost, BuildingType, CardRarity } from '../types';

// ================== ゲーム基本設定 ==================
export const GAME_CONFIG: GameConfig = {
  maxPlayers: 16,
  mapSize: 512,              // 512×512グリッド
  initialMaterials: {
    wood: 30,
    stone: 20,
    iron: 10,
  },
  maxHandCards: 7,
  gameTickRate: 60,           // 60 FPS
  zoneSchedule: [],           // 後で設定
};

// ================== プレイヤー設定 ==================
export const PLAYER_BASE_STATS = {
  maxHp: 100,
  maxShield: 50,
  attackPower: 10,
  defense: 0,
  attackSpeed: 1.0,
  criticalRate: 0.1,
  criticalDamage: 1.5,
  movementSpeed: 5.0,         // グリッド/秒
  visionRange: 100,           // グリッド
};

export const PLAYER_LEVEL_REQUIREMENTS = {
  1: 0,
  2: 100,
  3: 300,
  4: 700,
  5: 1400,
  10: 5000,
  20: 20000,
  30: 50000,
};

export const JOB_STAT_MODIFIERS = {
  WARRIOR: { attackPower: 1.3, defense: 0.9, maxHp: 1.2, attackSpeed: 0.9 },
  MAGE: { attackPower: 0.8, defense: 0.7, maxHp: 0.9, attackSpeed: 1.2 },
  RANGER: { attackPower: 1.0, defense: 0.8, maxHp: 1.0, attackSpeed: 1.4 },
  PALADIN: { attackPower: 0.9, defense: 1.4, maxHp: 1.4, attackSpeed: 0.8 },
};

// ================== ゾーン管理 ==================
export const ZONE_SHRINK_SCHEDULE: ZoneShrinkSchedule[] = [
  {
    stage: 1,
    startTime: 30000,          // 30秒後
    duration: 30000,           // 30秒かけて縮小
    newRadius: 350,
    damagePerSecond: 0,
  },
  {
    stage: 2,
    startTime: 90000,          // 90秒後
    duration: 30000,
    newRadius: 200,
    damagePerSecond: 5,
  },
  {
    stage: 3,
    startTime: 180000,         // 3分後
    duration: 30000,
    newRadius: 100,
    damagePerSecond: 10,
  },
  {
    stage: 4,
    startTime: 300000,         // 5分後
    duration: 30000,
    newRadius: 50,
    damagePerSecond: 15,
  },
  {
    stage: 5,
    startTime: 450000,         // 7.5分後
    duration: 30000,
    newRadius: 0,
    damagePerSecond: 20,
  },
];

export const INITIAL_ZONE_RADIUS = 256;  // 初期安全エリア半径
export const ZONE_DAMAGE_INTERVAL = 1000; // ダメージ判定間隔（ミリ秒）

// ================== 建築システム ==================
export const BUILDING_COSTS: Record<BuildingType, BuildingCost> = {
  WALL: {
    type: BuildingType.WALL,
    material: { wood: 10, stone: 5, iron: 0 },
    buildTime: 300,            // 0.3秒
  },
  STAIRS: {
    type: BuildingType.STAIRS,
    material: { wood: 15, stone: 10, iron: 0 },
    buildTime: 500,
  },
  FLOOR: {
    type: BuildingType.FLOOR,
    material: { wood: 20, stone: 10, iron: 5 },
    buildTime: 700,
  },
  CEILING: {
    type: BuildingType.CEILING,
    material: { wood: 25, stone: 15, iron: 5 },
    buildTime: 800,
  },
  RAMP: {
    type: BuildingType.RAMP,
    material: { wood: 20, stone: 15, iron: 0 },
    buildTime: 600,
  },
};

export const BUILDING_BASE_HP: Record<BuildingType, number> = {
  WALL: 150,
  STAIRS: 100,
  FLOOR: 120,
  CEILING: 120,
  RAMP: 100,
};

export const BUILDING_MATERIAL_MULTIPLIER: Record<string, number> = {
  wood: 1.0,
  stone: 1.3,
  iron: 1.5,
};

// ================== カードシステム ==================
export const CARD_RARITY_DROP_CHANCE: Record<CardRarity, number> = {
  COMMON: 0.60,
  UNCOMMON: 0.25,
  RARE: 0.10,
  EPIC: 0.04,
  LEGENDARY: 0.01,
};

export const CARD_LEVEL_EXP_COST = {
  1: 0,
  2: 50,
  3: 150,
  4: 350,
  5: 700,
  10: 3000,
};

// ================== ダメージ計算 ==================
export const DAMAGE_CALCULATION = {
  criticalChanceBase: 0.1,
  criticalDamageBase: 1.5,
  armorReduction: 0.05,       // 防御1につき5%ダメージ軽減
  typeEffectiveness: {
    'physical': { 'physical': 1.0, 'magic': 0.8, 'truedamage': 1.0 },
    'magic': { 'physical': 0.8, 'magic': 1.0, 'truedamage': 1.0 },
    'truedamage': { 'physical': 1.0, 'magic': 1.0, 'truedamage': 1.0 },
  },
};

// ================== マテリアル ==================
export const MATERIAL_LOOT_CHANCE = {
  wood: 0.50,
  stone: 0.35,
  iron: 0.15,
};

export const MATERIAL_PICKUP_AMOUNT: MaterialResources = {
  wood: 15,
  stone: 10,
  iron: 5,
};

// ================== 報酬・スキンコイン ==================
export const REWARD_SCALING = {
  winnerBonusExp: 500,
  killRewardExp: 50,
  survivalExpPerSecond: 1,
  placementBonus: [500, 300, 200, 100, 50], // 1位-5位
};

export const SKINCOINS = {
  dailyLoginBonus: 50,
  weeklyQuestBonus: 200,
  battlePassLevel: 100,
};

// ================== ステータス効果 ==================
export const STATUS_EFFECT_DURATION = {
  BURN: 3000,                 // 3秒間継続ダメージ
  FREEZE: 2000,               // 2秒間移動速度50%低下
  STUN: 1500,                 // 1.5秒間行動不可
  SHIELD: 5000,               // 5秒間シールド
  HEAL_OVER_TIME: 4000,       // 4秒間継続回復
  ATTACK_BOOST: 8000,         // 8秒間攻撃力+30%
  DEFENSE_BOOST: 8000,        // 8秒間防御力+30%
};

export const STATUS_EFFECT_MAGNITUDE = {
  BURN: 5,                    // 毎秒5ダメージ
  FREEZE: 0.5,                // 速度が50%に
  STUN: 1.0,                  // 行動完全禁止
  SHIELD: 30,                 // シールド量30
  HEAL_OVER_TIME: 5,          // 毎秒5回復
  ATTACK_BOOST: 0.3,          // 攻撃力+30%
  DEFENSE_BOOST: 0.3,         // 防御力+30%
};

// ================== 認証 ==================
export const AUTH_TRANSFER_CODE_LENGTH = 6;
export const AUTH_TRANSFER_CODE_VALIDITY = 24 * 60 * 60 * 1000; // 24時間
export const AUTH_TOKEN_VALIDITY = 7 * 24 * 60 * 60 * 1000; // 7日間

// ================== ネットワーク ==================
export const NETWORK_TICK_RATE = 20;      // サーバー更新レート（Hz）
export const PLAYER_SYNC_INTERVAL = 100;  // プレイヤー状態同期間隔（ミリ秒）
export const MAX_LATENCY = 500;            // 最大遅延（ミリ秒）

// ================== UI・表示 ==================
export const GRID_CELL_SIZE = 32;         // 1グリッドのピクセルサイズ
export const VIEWPORT_SCALE = 1.0;        // 表示倍率
export const MINIMAP_SCALE = 0.1;         // ミニマップの倍率

export const COLOR_PALETTE = {
  player: '#00ff00',
  enemy: '#ff0000',
  ally: '#00ffff',
  building: '#888888',
  zone: '#ff00ff',
  safe: 'rgba(0, 255, 0, 0.1)',
  danger: 'rgba(255, 0, 0, 0.2)',
};

// ================== サウンド ==================
export const SOUND_EFFECTS = {
  attack: 'assets/sounds/attack.mp3',
  hit: 'assets/sounds/hit.mp3',
  build: 'assets/sounds/build.mp3',
  loot: 'assets/sounds/loot.mp3',
  levelup: 'assets/sounds/levelup.mp3',
  elimination: 'assets/sounds/elimination.mp3',
  victory: 'assets/sounds/victory.mp3',
};
