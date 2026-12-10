import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('documents')
export class Document {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'title', type: 'varchar', length: 255, nullable: false })
  title: string;

  @Column({ name: 'project_id', type: 'varchar', length: 255, nullable: false })
  projectId: string;

  @Column({
    name: 'uploaded_by',
    type: 'varchar',
    length: 255,
    nullable: false,
  })
  uploadedBy: string;

  @Column({ name: 'file_name', type: 'varchar', length: 255, nullable: false })
  fileName: string;

  @Column({ name: 'file_path', type: 'varchar', length: 255, nullable: false })
  filePath: string;

  @Column({ name: 'mime_type', type: 'varchar', length: 255, nullable: false })
  mimeType: string;
  @Column({ name: 'file_size', type: 'bigint', nullable: false })
  fileSize: number;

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
}
