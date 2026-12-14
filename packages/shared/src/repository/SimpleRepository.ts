export interface SimpleRepository<Entity, ID> {
  save(entity: Entity): Promise<Entity | undefined>;
  findById(id: ID): Promise<Entity | undefined>;
  findAll(): Promise<Entity[] | undefined>;
}
