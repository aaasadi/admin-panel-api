import { Column, Entity, PrimaryColumn, Unique } from "typeorm";

@Entity()
@Unique(["key"])
export class Setting {
    @PrimaryColumn()
    key!: string;

    @Column()
    value!: string;
}