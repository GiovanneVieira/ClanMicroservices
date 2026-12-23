export interface SimpleRepository<Entity, ID> {
  save(entity: Entity): Promise<Entity>;
  findById(id: ID): Promise<Entity>;
  findAll(): Promise<Entity[]>;
}
