import { Column, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn, Unique } from "typeorm";
import { Role } from "./role.entity";
import { Profile } from "./profile.entity";

@Entity()
@Unique(["username"])
export class User {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column()
    username!: string;

    @Column({ default: true })
    isActive!: boolean;

    @Column()
    password!: string;

    @OneToOne(() => Profile)
    @JoinColumn()
    profile!: Profile;

    @ManyToOne(() => Role, (role) => role.users)
    role!: Role;
}