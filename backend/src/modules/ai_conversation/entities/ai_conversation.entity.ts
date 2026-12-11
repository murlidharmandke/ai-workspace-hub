import {Column, Entity , PrimaryGeneratedColumn, UpdateDateColumn, CreateDateColumn, ManyToOne, JoinColumn} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Project } from '../../projects/entities/project.entity';
import { IsString, IsNumber, isBoolean, IsBoolean } from 'class-validator';

@Entity('ai_conversations')
export class AiConversation {

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @IsNumber()
  @Column({ name: 'user_id', type: 'integer', nullable: false })
  userId: number;

  @IsString()
  @Column({ name: 'project_id', type: 'uuid', nullable: true })
  projectId: string | null;

  @IsString()
  @Column({ name:'Title', type: 'varchar', length: 255, nullable: false })
  title: string;

  @IsBoolean()
  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

    @Column({ name: 'is_deleted', type: 'boolean', default: false })
    isDeleted: boolean;

    @CreateDateColumn({
        name: 'created_at',
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
    })
    createdAt: Date;

    @UpdateDateColumn({
        name: 'updated_at',
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
    })
    updatedAt: Date;

    @ManyToOne(()=> User)
    @JoinColumn({ name: 'user_id' })
    user: User;

    @ManyToOne(()=> Project, { nullable: true })
    @JoinColumn({ name: 'project_id' })
    project: Project |null;
}