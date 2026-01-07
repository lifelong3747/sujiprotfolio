export interface IStorage {
  // Storage interface
}

export class MemStorage implements IStorage {
  constructor() {
  }
}

export const storage = new MemStorage();
