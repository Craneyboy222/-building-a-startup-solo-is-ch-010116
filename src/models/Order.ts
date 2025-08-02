import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { User } from './User';
import { Product } from './Product';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  orderDate: Date;

  @Column('decimal')
  totalAmount: number;

  @ManyToOne(type => User, user => user.orders)
  user: User;

  @OneToMany(type => Product, product => product.id)
  products: Product[];
}