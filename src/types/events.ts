/**
 * 2D Card Battle Royale - Event Type Definitions
 */

import { UUID, DamageEvent, Player, Building, GridCoord } from './index';

// ================== ゲームイベント ==================
export enum EventType {
  // プレイヤーイベント
  PLAYER_JOINED = 'PLAYER_JOINED',
  PLAYER_SPAWNED = 'PLAYER_SPAWNED',
  PLAYER_MOVED = 'PLAYER_MOVED',
  PLAYER_ELIMINATED = 'PLAYER_ELIMINATED',
  PLAYER_REVIVED = 'PLAYER_REVIVED',
  PLAYER_LEVEL_UP = 'PLAYER_LEVEL_UP',
  
  // 戦闘イベント
  ATTACK_STARTED = 'ATTACK_STARTED',
  DAMAGE_DEALT = 'DAMAGE_DEALT',
  DAMAGE_TAKEN = 'DAMAGE_TAKEN',
  KILL_CONFIRMED = 'KILL_CONFIRMED',
  
  // カードイベント
  CARD_PLAYED = 'CARD_PLAYED',
  CARD_DRAWN = 'CARD_DRAWN',
  CARD_DISCARDED = 'CARD_DISCARDED',
  CARD_ACQUIRED = 'CARD_ACQUIRED',
  
  // 建築イベント
  BUILDING_CREATED = 'BUILDING_CREATED',
  BUILDING_DAMAGED = 'BUILDING_DAMAGED',
  BUILDING_DESTROYED = 'BUILDING_DESTROYED',
  
  // リソースイベント
  MATERIAL_GATHERED = 'MATERIAL_GATHERED',
  MATERIAL_CONSUMED = 'MATERIAL_CONSUMED',
  LOOT_OPENED = 'LOOT_OPENED',
  
  // ゾーンイベント
  ZONE_SHRINK_WARNING = 'ZONE_SHRINK_WARNING',
  ZONE_SHRINK_STARTED = 'ZONE_SHRINK_STARTED',
  ZONE_SHRINK_ENDED = 'ZONE_SHRINK_ENDED',
  
  // ゲームイベント
  GAME_STARTED = 'GAME_STARTED',
  GAME_ENDED = 'GAME_ENDED',
  MATCH_STATISTICS = 'MATCH_STATISTICS',
}

// ================== イベントペイロード ==================
export interface GameEvent {
  type: EventType;
  timestamp: number;
  playerId?: UUID;
  data: any;
}

export interface PlayerJoinedEvent extends GameEvent {
  type: EventType.PLAYER_JOINED;
  data: {
    player: Player;
    totalPlayers: number;
  };
}

export interface PlayerSpawnedEvent extends GameEvent {
  type: EventType.PLAYER_SPAWNED;
  data: {
    position: GridCoord;
    materialDropped: { type: string; amount: number }[];
  };
}

export interface PlayerMovedEvent extends GameEvent {
  type: EventType.PLAYER_MOVED;
  data: {
    from: GridCoord;
    to: GridCoord;
    velocity: { x: number; y: number };
  };
}

export interface PlayerEliminatedEvent extends GameEvent {
  type: EventType.PLAYER_ELIMINATED;
  data: {
    eliminatedBy: UUID;
    position: GridCoord;
    remainingPlayers: number;
  };
}

export interface PlayerLevelUpEvent extends GameEvent {
  type: EventType.PLAYER_LEVEL_UP;
  data: {
    newLevel: number;
    expGained: number;
    totalExp: number;
    reward: {
      skinCoins: number;
      cardSlots: number;
    };
  };
}

export interface DamageDealtEvent extends GameEvent {
  type: EventType.DAMAGE_DEALT;
  data: DamageEvent & {
    targetRemainingHp: number;
  };
}

export interface CardPlayedEvent extends GameEvent {
  type: EventType.CARD_PLAYED;
  data: {
    cardId: UUID;
    cardName: string;
    targetPosition?: GridCoord;
    materialCost?: { wood: number; stone: number; iron: number };
  };
}

export interface BuildingCreatedEvent extends GameEvent {
  type: EventType.BUILDING_CREATED;
  data: {
    building: Building;
    materialUsed: { type: string; amount: number };
  };
}

export interface BuildingDestroyedEvent extends GameEvent {
  type: EventType.BUILDING_DESTROYED;
  data: {
    buildingId: UUID;
    buildingType: string;
    destroyedBy: UUID;
    position: GridCoord;
  };
}

export interface MaterialGatheredEvent extends GameEvent {
  type: EventType.MATERIAL_GATHERED;
  data: {
    materialType: 'wood' | 'stone' | 'iron';
    amount: number;
    totalMaterials: { wood: number; stone: number; iron: number };
  };
}

export interface ZoneShrinkWarningEvent extends GameEvent {
  type: EventType.ZONE_SHRINK_WARNING;
  data: {
    stage: number;
    timeUntilShrink: number;
    newRadius: number;
  };
}

export interface GameEndedEvent extends GameEvent {
  type: EventType.GAME_ENDED;
  data: {
    winner: UUID;
    winnerName: string;
    survivingPlayers: {
      rank: number;
      playerId: UUID;
      killCount: number;
    }[];
    matchDuration: number;
    statistics: {
      totalKills: number;
      totalDamageDealt: number;
      largestKillSpree: number;
    };
  };
}

// ================== イベントリスナー ==================
export type EventListener = (event: GameEvent) => void;

export interface EventEmitter {
  on(eventType: EventType, listener: EventListener): void;
  off(eventType: EventType, listener: EventListener): void;
  emit(event: GameEvent): void;
  clear(): void;
}
