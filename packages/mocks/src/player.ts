import type { Event, MockSession, MockEvent } from '@mcp-demo/types';

export class MockSessionPlayer {
  private sessionId: string;
  private events: MockEvent[];
  private currentIndex: number = 0;
  private timeoutId?: NodeJS.Timeout;
  private listeners: Set<(event: Event) => void> = new Set();
  private speed: number = 1.0;
  private isPaused: boolean = false;

  constructor(session: MockSession, sessionId: string) {
    this.sessionId = sessionId;
    this.events = session.events;
  }

  onEvent(callback: (event: Event) => void): () => void {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  start(): void {
    console.log(`🎮 MockSessionPlayer.start() called, events: ${this.events.length}, listeners: ${this.listeners.size}`);
    this.isPaused = false;
    this.playNext();
  }

  pause(): void {
    this.isPaused = true;
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = undefined;
    }
  }

  resume(): void {
    if (this.isPaused) {
      this.isPaused = false;
      this.playNext();
    }
  }

  stop(): void {
    this.pause();
    this.currentIndex = 0;
  }

  setSpeed(speed: number): void {
    this.speed = Math.max(0.1, Math.min(5, speed));
  }

  getProgress(): number {
    return this.events.length > 0 ? this.currentIndex / this.events.length : 0;
  }

  private playNext(): void {
    if (this.isPaused) {
      console.log(`⏸️  Player paused at index ${this.currentIndex}`);
      return;
    }
    if (this.currentIndex >= this.events.length) {
      console.log(`🏁 All events played (${this.events.length})`);
      return;
    }

    const mockEvent = this.events[this.currentIndex];
    const delay = mockEvent.delay / this.speed;

    console.log(`⏱️  Scheduling event ${this.currentIndex + 1}/${this.events.length} in ${delay}ms`);

    this.timeoutId = setTimeout(() => {
      const event: Event = {
        id: `evt_${Date.now()}_${this.currentIndex}`,
        ts: Date.now(),
        sessionId: this.sessionId,
        ...mockEvent.event,
      };

      console.log(`🎯 Emitting event ${this.currentIndex + 1}: ${event.type} to ${this.listeners.size} listeners`);
      this.listeners.forEach(listener => {
        listener(event);
      });
      this.currentIndex++;
      this.playNext();
    }, delay);
  }
}

