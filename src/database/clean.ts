import { AppDataSource } from './data-source';

async function clearDatabase() {
    await AppDataSource.initialize();

    const entities = AppDataSource.entityMetadatas;

    for (const entity of entities) {
        const repository = AppDataSource.getRepository(entity.name);

        console.log(`Clearing ${entity.tableName}`);

        await repository.query(`TRUNCATE TABLE "${entity.tableName}" RESTART IDENTITY CASCADE;`);
    }

    await AppDataSource.destroy();
    console.log('Database cleared');
}

clearDatabase();