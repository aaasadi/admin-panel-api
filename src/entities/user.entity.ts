import { Column, Entity, PrimaryGeneratedColumn, Unique } from "typeorm";

@Entity()
@Unique(["username"])
export class User {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    username!: string;

    @Column()
    firstName!: string;

    @Column()
    lastName!: string;

    @Column({ default: true })
    isActive!: boolean;

    @Column()
    password!: string;
}