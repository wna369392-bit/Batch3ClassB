import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCustomerDto } from './dto/create-customer.dto.js';
import { UpdateCustomerDto } from './dto/update-customer.dto.js';
import { Customer } from './entities/customer.entity.js';

@Injectable()
export class CustomersService {
  // Memory Storage အဖြစ် Array ကို အသုံးပြုခြင်း
  private customers: Customer[] = [{
      id: 1,
      name: 'Aung Aung',
      email: 'aung@mail.com',
      phone: '091234567',
    },
    {
      id: 2,
      name: 'Su Su',
      email: 'susu@mail.com',
      phone: '099876543',
    },
  ];
  private idCounter = 3;

  // 1. Create (အသစ်ထည့်ခြင်း)
  create(createCustomerDto: CreateCustomerDto): Customer {
    const newCustomer: Customer = {
      id: this.idCounter++,
      ...createCustomerDto,
    };
    this.customers.push(newCustomer);
    return newCustomer;
  }

  // 2. Read All (အားလုံးပြန်ယူခြင်း)
  findAll(): Customer[] {
    return this.customers;
  }

  // 3. Read One (ID ဖြင့် တစ်ခုချင်းပြန်ယူခြင်း)
  findOne(id: number): Customer {
    const customer = this.customers.find((c) => c.id === id);
    if (!customer) {
      throw new NotFoundException(`Customer with ID ${id} not found`);
    }
    return customer;
  }

  // 4. Update (ပြင်ဆင်ခြင်း)
  update(id: number, updateCustomerDto: UpdateCustomerDto): Customer {
    const customer = this.findOne(id); // မရှိလျှင် NotFoundException တက်မည်
    Object.assign(customer, updateCustomerDto);
    return customer;
  }

  // 5. Delete (ဖျက်ခြင်း)
  remove(id: number): { message: string } {
    const index = this.customers.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new NotFoundException(`Customer with ID ${id} not found`);
    }
    this.customers.splice(index, 1);
    return { message: `Customer with ID ${id} deleted successfully` };
  }
}