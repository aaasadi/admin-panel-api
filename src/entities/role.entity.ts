import { Column, Entity, JoinTable, ManyToMany, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./user.entity";
import { Permission } from "./permission.entity";

@Entity()
export class Role {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column()
    label!: string;

    @OneToMany(() => User, (user) => user.role)
    users!: User[];

    @ManyToMany(() => Permission)
    @JoinTable()
    permissions!: Permission[];
}