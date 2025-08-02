import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';

@Entity()
export class AuditLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  action: string;

  @Column()
  timestamp: Date;

  @Column('text')
  details: string;

  @ManyToOne(type => User, user => user.auditLogs)
  user: User;
}